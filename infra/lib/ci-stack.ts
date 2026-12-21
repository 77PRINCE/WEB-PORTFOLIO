import * as cdk from "aws-cdk-lib";
import * as iam from "aws-cdk-lib/aws-iam";
import { type Construct } from "constructs";

/**
 * GitHub OIDC provider + deploy role (no long-lived AWS keys).
 * Scope trust to repo/branch/environment before production use.
 */
export class CiOidcStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const provider = new iam.OpenIdConnectProvider(this, "GitHubOidc", {
      url: "https://token.actions.githubusercontent.com",
      clientIds: ["sts.amazonaws.com"],
    });

    const deployRole = new iam.Role(this, "GitHubDeployRole", {
      assumedBy: new iam.OpenIdConnectPrincipal(provider).withConditions({
        StringLike: {
          "token.actions.githubusercontent.com:sub":
            "repo:77PRINCE/WEB-PORTFOLIO:ref:refs/heads/main",
        },
        StringEquals: {
          "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
        },
      }),
      description: "GitHub Actions OIDC deploy role for folio (scoped).",
      maxSessionDuration: cdk.Duration.hours(1),
    });

    // Minimal starter: allow CDK assume/deploy roles in same account. Tighten to specific role ARNs after bootstrap.
    deployRole.addToPolicy(
      new iam.PolicyStatement({
        actions: ["sts:AssumeRole"],
        resources: [`arn:aws:iam::${this.account}:role/cdk-*`],
      }),
    );

    new cdk.CfnOutput(this, "GitHubDeployRoleArn", { value: deployRole.roleArn });
  }
}

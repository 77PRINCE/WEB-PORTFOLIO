#!/usr/bin/env node
import * as cdk from "aws-cdk-lib";
import { SiteStack } from "../lib/site-stack.js";
import { CiOidcStack } from "../lib/ci-stack.js";

const app = new cdk.App();
const env = {
  account: process.env.CDK_DEFAULT_ACCOUNT,
  region: process.env.AWS_REGION ?? "eu-north-1",
};

const stage = app.node.tryGetContext("stage") ?? "staging";
const tags = { project: "folio", stage: String(stage) };

const site = new SiteStack(app, `FolioSite-${String(stage)}`, { env, stage: String(stage) });
const ci = new CiOidcStack(app, "FolioCiOidc", { env });

for (const stack of [site, ci]) {
  cdk.Tags.of(stack).add("project", tags.project);
  cdk.Tags.of(stack).add("stage", tags.stage);
}

#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { auditErrorTaxonomyDocs, formatReport, parseArgs } from '../src/index.js';
const help=`api-error-taxonomy-doctor

Audit API error taxonomy docs for stable codes, HTTP mapping, response schema, retryability, validation details, auth errors, correlation IDs, redaction, examples, SDK handling, and ownership.

Usage:\n  api-error-taxonomy-doctor <file.md> [--min-score 80] [--json] [--expect-fail]\n`;
try{const args=parseArgs(process.argv.slice(2));if(args.help){console.log(help);process.exit(0)}if(!args.file)throw new Error('Missing file. Run with --help for usage.');const report=auditErrorTaxonomyDocs(readFileSync(args.file,'utf8'),{minScore:args.minScore});if(args.json)console.log(JSON.stringify(report,null,2));else console.log(formatReport(report));process.exit((args.expectFail?!report.passed:report.passed)?0:1)}catch(e){console.error(`api-error-taxonomy-doctor: ${e.message}`);process.exit(2)}

# Bash Scripting

[Open the course](https://snowwulf96.github.io/bash-scripting/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

Shell syntax, quoting, arguments, tests, loops, functions, files, and reliable script behaviour.

18 focused lessons in 6 modules, with 18 linked concept guides. Each guide uses a course example and links to primary documentation. Lessons keep definitions optional rather than inserting a glossary wall into the exercise. Related commands and methods are grouped around useful tasks.

Practice uses a concrete case, a choice of next actions, and explanatory feedback. Progress stays in this browser only; there is no account or cross-device sync.

## Learning path

You can start here; the hub also has suggested role-based paths.

| Module | Topic | Lessons |
| --- | --- | --- |
| 1 | Bash scripting basics | Bash variables, expansions, and quoting; Bash pipes, redirection, and exit status; Loops, tests, scripts, and planning before changes |
| 2 | Interpreter, paths, and file effects | Bash, sh, shebangs, and executable files; Working directories, paths, and file names; Files, directories, permissions, and real effects |
| 3 | Streams, status, and conditions | Standard output, standard error, and redirection; Exit status and if commands; test, brackets, and Bash conditional expressions |
| 4 | Arguments, substitution, and text input | Positional arguments, $# and quoted "$@"; Command substitution and returned text; while read, IFS, and backslashes |
| 5 | Arrays, functions, and patterns | Bash arrays, indexes, and element expansion; Functions, local variables, output, and return status; Globs, regular expressions, and literal file names |
| 6 | Parsing, cleanup, and failure policy | grep, sed, awk, and choosing a parser; Temporary files, traps, and cleanup ownership; Error policies, pipefail, and ShellCheck |

## Practice environment

Browser practice checks choices in fictional cases. It does not administer a directory, tenant, device, network, or repository. Optional commands run only in their labelled external tool and environment. No Python installation is needed for these cases.

17 lessons have optional external labs with their required tools and permissions stated. AD, Microsoft 365, Power BI, cloud, and other vendor services were not provisioned or changed by this course. Some portable Bash/CMD/Git examples were separately run in isolated practice folders; the central release report records that exact scope.

## Develop and check

Use Node.js 22+. No npm dependencies are required.

```sh
npm run dev
npm test
npm run test:scenarios
npm run build
```

The build writes dist/. GitHub Actions checks and publishes main-branch updates to Pages. Use HTTP localhost, rather than opening index.html as a file. Lessons are in curriculum.js and any imported lesson files; linked guide content is in concepts.js.

## Recorded verification

8 engine/metadata tests and 54 case-choice checks passed. These establish the specified contracts, not correctness of arbitrary submissions or production configuration. See [REVIEW.md](REVIEW.md), [verification.json](verification.json), and the [central coverage review](https://github.com/SnowWulf96/data-learning-hub/blob/main/COVERAGE.md).

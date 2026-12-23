// Original teaching cases; external administration and shell labs are not run here.
export const modules = [
  {
    "id": "bash-support",
    "title": "Bash scripting basics",
    "tagline": "Variables, quoting, pipes, exit status, and small scripts.",
    "color": "#a6c8dc",
    "lessons": [
      {
        "id": "bash-variables-quoting",
        "title": "Bash variables, expansions, and quoting",
        "minutes": 14,
        "language": "scenario",
        "intro": "Bash is a shell and scripting language common on Linux and available in approved environments such as WSL.",
        "paragraphs": [
          "Bash is a shell and scripting language common on Linux and available in approved environments such as WSL. Assign a variable without spaces around =, and expand it with $name. Single quotes preserve literal text; double quotes allow expansions while preserving argument boundaries for spaces.",
          "A shell expansion can otherwise split text into multiple arguments and can interpret filename patterns. Quote expansions used as ordinary text/path arguments. A script’s interpreter and platform must match its syntax; a .sh filename does not make Bash available in Windows CMD."
        ],
        "analogy": "Identify what the evidence proves, then choose the smallest authorised next step.",
        "takeaways": [
          "Double-quoted expansion preserves the intended ordinary argument when a value contains spaces.",
          "Record what was observed, what was changed with approval, and how success was verified.",
          "Use the linked documentation and your organisation’s runbook for the actual environment."
        ],
        "gotcha": "This browser contains fictional practice cases. It does not inspect or administer Active Directory, Microsoft 365, Windows, or a live network.",
        "example": "A Bash variable contains the folder name monthly reports and is passed unquoted as a path argument.",
        "steps": [
          "Read the symptom and scope.",
          "Separate observations from assumptions.",
          "Select a next action and explain which evidence would confirm it."
        ],
        "exercise": {
          "prompt": "A Bash variable contains the folder name monthly reports and is passed unquoted as a path argument. What is the best next action under the stated conditions?",
          "options": [
            "Assume spaces inside the variable are always one argument unquoted.",
            "Run the Bash script in CMD and expect identical syntax.",
            "Use a correctly quoted expansion and verify the path in a disposable practice context."
          ],
          "correct": 2,
          "explanation": "Double-quoted expansion preserves the intended ordinary argument when a value contains spaces."
        },
        "sources": [
          [
            "Official reading: Bash variables, expansions, and quoting",
            "https://tiswww.case.edu/php/chet/bash/bashref.html"
          ]
        ],
        "vendorLab": {
          "title": "Optional external practice",
          "language": "bash",
          "code": "name=\"Sam\"\nprintf 'Hello, %s\\n' \"$name\"\nprintf 'Literal: $name\\n'",
          "requirements": "Use a Bash shell on an approved practice system. These commands are not Windows CMD or PowerShell syntax. Work only with fictional values and a disposable local practice folder."
        }
      },
      {
        "id": "bash-pipes-status",
        "title": "Bash pipes, redirection, and exit status",
        "minutes": 14,
        "language": "scenario",
        "intro": "Bash pipelines commonly pass text bytes between commands.",
        "paragraphs": [
          "Bash pipelines commonly pass text bytes between commands. A command’s exit status is available as $? immediately afterwards. > redirects output and may overwrite its target; >> appends. The default pipeline status follows the final command, while pipefail changes that rule under Bash’s documented behaviour.",
          "A later successful command can hide an earlier failure if the script checks the wrong status. Capture the result at the relevant boundary and understand pipeline settings. Inspect read-only data first; redirection and scripted file operations have real effects outside the browser."
        ],
        "analogy": "Identify what the evidence proves, then choose the smallest authorised next step.",
        "takeaways": [
          "Default pipeline success may describe only its final command; the intended failure contract must be explicit.",
          "Record what was observed, what was changed with approval, and how success was verified.",
          "Use the linked documentation and your organisation’s runbook for the actual environment."
        ],
        "gotcha": "This browser contains fictional practice cases. It does not inspect or administer Active Directory, Microsoft 365, Windows, or a live network.",
        "example": "An early command in a Bash pipeline fails, but the final formatting command succeeds and the script reports overall success.",
        "steps": [
          "Read the symptom and scope.",
          "Separate observations from assumptions.",
          "Select a next action and explain which evidence would confirm it."
        ],
        "exercise": {
          "prompt": "An early command in a Bash pipeline fails, but the final formatting command succeeds and the script reports overall success. What is the best next action under the stated conditions?",
          "options": [
            "Treat a printed success message as stronger evidence than the exit result.",
            "Review the pipeline-status policy and capture the relevant failure using documented Bash handling.",
            "Assume every stage must have succeeded because the last one did."
          ],
          "correct": 1,
          "explanation": "Default pipeline success may describe only its final command; the intended failure contract must be explicit."
        },
        "sources": [
          [
            "Official reading: Bash pipes, redirection, and exit status",
            "https://tiswww.case.edu/php/chet/bash/bashref.html"
          ]
        ],
        "vendorLab": {
          "title": "Optional external practice",
          "language": "bash",
          "code": "printf 'ready\\n' | grep ready\nprintf 'status=%s\\n' \"$?\"",
          "requirements": "Use a Bash shell on an approved practice system. These commands are not Windows CMD or PowerShell syntax. Work only with fictional values and a disposable local practice folder."
        }
      },
      {
        "id": "bash-loops-safe-scripts",
        "title": "Loops, tests, scripts, and planning before changes",
        "minutes": 14,
        "language": "scenario",
        "intro": "A loop repeats a block for selected values.",
        "paragraphs": [
          "A loop repeats a block for selected values. A shell script records commands for a chosen interpreter. Tests and exit handling decide what should happen when inputs or commands fail. A dry run must actually avoid changing things; a printed label does not provide that guarantee.",
          "Begin with fictional values and a disposable practice directory. Keep paths quoted, check assumptions, and separate planning from effects. Do not turn an unreviewed recursive deletion or bulk account change into a first scripting exercise. Escalate production automation through normal review and permission controls."
        ],
        "analogy": "Identify what the evidence proves, then choose the smallest authorised next step.",
        "takeaways": [
          "A dry run is defined by its effects, not its message or flag name.",
          "Record what was observed, what was changed with approval, and how success was verified.",
          "Use the linked documentation and your organisation’s runbook for the actual environment."
        ],
        "gotcha": "This browser contains fictional practice cases. It does not inspect or administer Active Directory, Microsoft 365, Windows, or a live network.",
        "example": "A new support script is meant to list planned actions before any approved changes, but its preview branch still writes files.",
        "steps": [
          "Read the symptom and scope.",
          "Separate observations from assumptions.",
          "Select a next action and explain which evidence would confirm it."
        ],
        "exercise": {
          "prompt": "A new support script is meant to list planned actions before any approved changes, but its preview branch still writes files. What is the best next action under the stated conditions?",
          "options": [
            "Run it against all production accounts to discover what it does.",
            "Separate the plan from changes and test that the preview leaves its targets unchanged.",
            "Rename the output Dry run and assume it is safe."
          ],
          "correct": 1,
          "explanation": "A dry run is defined by its effects, not its message or flag name."
        },
        "sources": [
          [
            "Official reading: Loops, tests, scripts, and planning before changes",
            "https://tiswww.case.edu/php/chet/bash/bashref.html"
          ]
        ],
        "vendorLab": {
          "title": "Optional external practice",
          "language": "bash",
          "code": "for name in \"Sam\" \"Jo\"; do\n    printf 'Would inspect account: %s\\n' \"$name\"\ndone",
          "requirements": "Use a Bash shell on an approved practice system. These commands are not Windows CMD or PowerShell syntax. Work only with fictional values and a disposable local practice folder."
        }
      }
    ]
  },
  {
    "id": "more-1",
    "title": "Interpreter, paths, and file effects",
    "tagline": "One concept, a concrete example, and a checked case.",
    "color": "#a6c8dc",
    "lessons": [
      {
        "id": "bash-interpreters",
        "title": "Bash, sh, shebangs, and executable files",
        "minutes": 16,
        "language": "scenario",
        "intro": "A shell interprets command syntax.",
        "paragraphs": [
          "A shell interprets command syntax. Bash supports features that a generic POSIX sh script cannot automatically assume. A shebang such as #!/usr/bin/env bash identifies an interpreter for supported direct execution; executable permission and the launch method also matter.",
          "Running bash practice.sh explicitly chooses Bash. Running sh practice.sh can ignore a Bash-oriented shebang and fail on Bash-specific syntax. A .sh extension does not itself select the interpreter."
        ],
        "analogy": "Connect the observed result to the rule that explains it, then verify the next step.",
        "takeaways": [
          "Interpreter selection and supported syntax are part of a script’s contract.",
          "Read the linked command or platform documentation before using an unfamiliar option.",
          "Keep practice work in the named lab and record the result rather than assuming success."
        ],
        "gotcha": "Browser cases check reasoning. External commands and administration are not executed by this page.",
        "example": "A script using Bash arrays fails when launched with sh.",
        "steps": [
          "Read the concept and example.",
          "Identify what the case proves and what remains unknown.",
          "Choose the next action, then check the independent concept question."
        ],
        "exercise": {
          "prompt": "A script using Bash arrays fails when launched with sh. Choose the most appropriate next step.",
          "options": [
            "Rename the file and expect its syntax to translate.",
            "Use the documented intended interpreter and check the script’s portability contract.",
            "Assume every shell implements every Bash feature."
          ],
          "correct": 1,
          "explanation": "Interpreter selection and supported syntax are part of a script’s contract."
        },
        "sources": [
          [
            "Official reading: Bash, sh, shebangs, and executable files",
            "https://tiswww.case.edu/php/chet/bash/bashref.html"
          ]
        ],
        "vendorLab": {
          "title": "Optional external practice",
          "language": "bash",
          "code": "#!/usr/bin/env bash\nprintf 'Hello from Bash\\n'",
          "requirements": "Use the named shell/tool in an approved isolated practice environment with fictional files or identities. Review every command and required permission first. The website does not execute this lab. Do not paste private output or credentials here."
        }
      },
      {
        "id": "bash-paths",
        "title": "Working directories, paths, and file names",
        "minutes": 16,
        "language": "scenario",
        "intro": "A path identifies a file or directory.",
        "paragraphs": [
          "A path identifies a file or directory. Relative paths are resolved from the process’s current working directory, not automatically from the script’s own folder. Quoting expansions preserves spaces in ordinary path arguments. Filename case sensitivity depends on the underlying environment.",
          "pwd reports the current directory. cd changes it for the current shell; a separately launched script normally cannot change its parent shell’s directory by merely running cd."
        ],
        "analogy": "Connect the observed result to the rule that explains it, then verify the next step.",
        "takeaways": [
          "Paths need an explicit base and correctly preserved argument boundaries.",
          "Read the linked command or platform documentation before using an unfamiliar option.",
          "Keep practice work in the named lab and record the result rather than assuming success."
        ],
        "gotcha": "Browser cases check reasoning. External commands and administration are not executed by this page.",
        "example": "A script finds its input only when launched from one folder.",
        "steps": [
          "Read the concept and example.",
          "Identify what the case proves and what remains unknown.",
          "Choose the next action, then check the independent concept question."
        ],
        "exercise": {
          "prompt": "A script finds its input only when launched from one folder. Choose the most appropriate next step.",
          "options": [
            "Assume every caller starts in the script’s folder.",
            "Remove spaces from unrelated user data to avoid quoting.",
            "Make the intended input path or base-directory contract explicit."
          ],
          "correct": 2,
          "explanation": "Paths need an explicit base and correctly preserved argument boundaries."
        },
        "sources": [
          [
            "Official reading: Working directories, paths, and file names",
            "https://tiswww.case.edu/php/chet/bash/bashref.html"
          ]
        ],
        "vendorLab": {
          "title": "Optional external practice",
          "language": "bash",
          "code": "pwd\nprintf '%s\\n' \"folder with spaces\"",
          "requirements": "Use the named shell/tool in an approved isolated practice environment with fictional files or identities. Review every command and required permission first. The website does not execute this lab. Do not paste private output or credentials here."
        }
      },
      {
        "id": "bash-files",
        "title": "Files, directories, permissions, and real effects",
        "minutes": 16,
        "language": "scenario",
        "intro": "ls inspects names; mkdir creates a directory; cp copies; mv moves or renames; rm removes.",
        "paragraphs": [
          "ls inspects names; mkdir creates a directory; cp copies; mv moves or renames; rm removes. Permissions govern allowed access and execution. An operation’s scope comes from its exact arguments and options, so a familiar command name does not guarantee a harmless effect.",
          "Start with a disposable practice folder. A wildcard can match more names than expected; inspect a planned target set before any approved removal or bulk operation."
        ],
        "analogy": "Connect the observed result to the rule that explains it, then verify the next step.",
        "takeaways": [
          "Copying, moving, and deleting have distinct effects and permission needs.",
          "Read the linked command or platform documentation before using an unfamiliar option.",
          "Keep practice work in the named lab and record the result rather than assuming success."
        ],
        "gotcha": "Browser cases check reasoning. External commands and administration are not executed by this page.",
        "example": "The task is to preserve an original file and make a second copy.",
        "steps": [
          "Read the concept and example.",
          "Identify what the case proves and what remains unknown.",
          "Choose the next action, then check the independent concept question."
        ],
        "exercise": {
          "prompt": "The task is to preserve an original file and make a second copy. Choose the most appropriate next step.",
          "options": [
            "Use mv and assume the original path remains.",
            "Use an unreviewed recursive delete to simplify copying.",
            "Choose a documented copy operation with verified practice paths."
          ],
          "correct": 2,
          "explanation": "Copying, moving, and deleting have distinct effects and permission needs."
        },
        "sources": [
          [
            "Official reading: Files, directories, permissions, and real effects",
            "https://tiswww.case.edu/php/chet/bash/bashref.html"
          ]
        ],
        "vendorLab": {
          "title": "Optional external practice",
          "language": "bash",
          "code": "ls -ld .\ncommand -v cp",
          "requirements": "Use the named shell/tool in an approved isolated practice environment with fictional files or identities. Review every command and required permission first. The website does not execute this lab. Do not paste private output or credentials here."
        }
      }
    ]
  },
  {
    "id": "more-2",
    "title": "Streams, status, and conditions",
    "tagline": "One concept, a concrete example, and a checked case.",
    "color": "#a6c8dc",
    "lessons": [
      {
        "id": "bash-streams",
        "title": "Standard output, standard error, and redirection",
        "minutes": 16,
        "language": "scenario",
        "intro": "Standard output carries ordinary results; standard error carries diagnostics.",
        "paragraphs": [
          "Standard output carries ordinary results; standard error carries diagnostics. > redirects and can overwrite; >> appends. Redirection order matters because each operation changes a stream’s destination at that point. A pipeline normally connects standard output, not every possible diagnostic stream.",
          "A downstream parser should not accidentally treat a warning as a data row. Store only necessary diagnostics in an approved location, with the expected overwrite and privacy policy."
        ],
        "analogy": "Connect the observed result to the rule that explains it, then verify the next step.",
        "takeaways": [
          "Streams and exit results represent different information.",
          "Read the linked command or platform documentation before using an unfamiliar option.",
          "Keep practice work in the named lab and record the result rather than assuming success."
        ],
        "gotcha": "Browser cases check reasoning. External commands and administration are not executed by this page.",
        "example": "A parser receives results but the explanation of a failure was written to standard error.",
        "steps": [
          "Read the concept and example.",
          "Identify what the case proves and what remains unknown.",
          "Choose the next action, then check the independent concept question."
        ],
        "exercise": {
          "prompt": "A parser receives results but the explanation of a failure was written to standard error. Choose the most appropriate next step.",
          "options": [
            "Inspect the correct stream and exit result instead of declaring the absence of data a success.",
            "Assume a pipe automatically merges every stream.",
            "Discard all diagnostics before investigating."
          ],
          "correct": 0,
          "explanation": "Streams and exit results represent different information."
        },
        "sources": [
          [
            "Official reading: Standard output, standard error, and redirection",
            "https://tiswww.case.edu/php/chet/bash/bashref.html"
          ]
        ],
        "vendorLab": {
          "title": "Optional external practice",
          "language": "bash",
          "code": "printf 'result\\n'\nprintf 'example diagnostic\\n' >&2",
          "requirements": "Use the named shell/tool in an approved isolated practice environment with fictional files or identities. Review every command and required permission first. The website does not execute this lab. Do not paste private output or credentials here."
        }
      },
      {
        "id": "bash-status-tests",
        "title": "Exit status and if commands",
        "minutes": 16,
        "language": "scenario",
        "intro": "In Bash, exit status 0 conventionally means success; nonzero values have command-specific meanings.",
        "paragraphs": [
          "In Bash, exit status 0 conventionally means success; nonzero values have command-specific meanings. if runs a command or list and chooses a branch from its status. A text value that says true is not the same thing as a command returning status 0.",
          "if grep -q pattern file tests the search command’s result under its contract. Capture $? immediately if you need the previous result, because later commands replace it."
        ],
        "analogy": "Connect the observed result to the rule that explains it, then verify the next step.",
        "takeaways": [
          "Exit status belongs to a specific operation and has a documented meaning.",
          "Read the linked command or platform documentation before using an unfamiliar option.",
          "Keep practice work in the named lab and record the result rather than assuming success."
        ],
        "gotcha": "Browser cases check reasoning. External commands and administration are not executed by this page.",
        "example": "A failed command is followed by a successful printf before the script examines $?.",
        "steps": [
          "Read the concept and example.",
          "Identify what the case proves and what remains unknown.",
          "Choose the next action, then check the independent concept question."
        ],
        "exercise": {
          "prompt": "A failed command is followed by a successful printf before the script examines $?. Choose the most appropriate next step.",
          "options": [
            "Assume all nonzero values mean identical failures for every tool.",
            "Check or capture the relevant command result before another command replaces it.",
            "Treat the final printf status as proof the earlier operation succeeded."
          ],
          "correct": 1,
          "explanation": "Exit status belongs to a specific operation and has a documented meaning."
        },
        "sources": [
          [
            "Official reading: Exit status and if commands",
            "https://tiswww.case.edu/php/chet/bash/bashref.html"
          ]
        ],
        "vendorLab": {
          "title": "Optional external practice",
          "language": "bash",
          "code": "if true; then\n    printf 'The command succeeded\\n\n';\nfi",
          "requirements": "Use the named shell/tool in an approved isolated practice environment with fictional files or identities. Review every command and required permission first. The website does not execute this lab. Do not paste private output or credentials here."
        }
      },
      {
        "id": "bash-condition-syntax",
        "title": "test, brackets, and Bash conditional expressions",
        "minutes": 16,
        "language": "scenario",
        "intro": "[ is a command with argument rules and a closing ] argument.",
        "paragraphs": [
          "[ is a command with argument rules and a closing ] argument. Bash [[ ... ]] is a conditional construct with its own rules. Spaces, quoting, and operators matter; these are not Python expressions or array indexing. Use -n for a non-empty string and appropriate operators for the chosen test.",
          "[ -n \"$name\" ] preserves a possibly empty value as one argument. [[ ... ]] is a Bash feature and should not be assumed in every sh implementation."
        ],
        "analogy": "Connect the observed result to the rule that explains it, then verify the next step.",
        "takeaways": [
          "Conditional syntax and argument preservation depend on the selected shell construct.",
          "Read the linked command or platform documentation before using an unfamiliar option.",
          "Keep practice work in the named lab and record the result rather than assuming success."
        ],
        "gotcha": "Browser cases check reasoning. External commands and administration are not executed by this page.",
        "example": "An empty variable disappears from an unquoted single-bracket test and changes its arguments.",
        "steps": [
          "Read the concept and example.",
          "Identify what the case proves and what remains unknown.",
          "Choose the next action, then check the independent concept question."
        ],
        "exercise": {
          "prompt": "An empty variable disappears from an unquoted single-bracket test and changes its arguments. Choose the most appropriate next step.",
          "options": [
            "Use the correct test syntax and quote ordinary expansions appropriately.",
            "Assume omitted spaces around brackets are always accepted.",
            "Copy the expression into every shell without checking support."
          ],
          "correct": 0,
          "explanation": "Conditional syntax and argument preservation depend on the selected shell construct."
        },
        "sources": [
          [
            "Official reading: test, brackets, and Bash conditional expressions",
            "https://tiswww.case.edu/php/chet/bash/bashref.html"
          ]
        ],
        "vendorLab": {
          "title": "Optional external practice",
          "language": "bash",
          "code": "name=\"Sam\"\nif [ -n \"$name\" ]; then printf 'Name supplied\\n'; fi",
          "requirements": "Use the named shell/tool in an approved isolated practice environment with fictional files or identities. Review every command and required permission first. The website does not execute this lab. Do not paste private output or credentials here."
        }
      }
    ]
  },
  {
    "id": "more-3",
    "title": "Arguments, substitution, and text input",
    "tagline": "One concept, a concrete example, and a checked case.",
    "color": "#a6c8dc",
    "lessons": [
      {
        "id": "bash-positional-arguments",
        "title": "Positional arguments, $# and quoted \"$@\"",
        "minutes": 16,
        "language": "scenario",
        "intro": "Positional arguments supply values to a script or function.",
        "paragraphs": [
          "Positional arguments supply values to a script or function. $1 is the first; $# counts them. Quoted \"$@\" expands to separate arguments while preserving each argument’s boundary. Quoted \"$*\" joins them using the applicable separator, so the two are not interchangeable.",
          "A single argument \"Sam Lee\" should remain one value when passed onward. for value in \"$@\" handles the supplied arguments separately."
        ],
        "analogy": "Connect the observed result to the rule that explains it, then verify the next step.",
        "takeaways": [
          "Preserving argument boundaries avoids changing the caller’s intended inputs.",
          "Read the linked command or platform documentation before using an unfamiliar option.",
          "Keep practice work in the named lab and record the result rather than assuming success."
        ],
        "gotcha": "Browser cases check reasoning. External commands and administration are not executed by this page.",
        "example": "A wrapper needs to forward several original arguments, including one containing spaces.",
        "steps": [
          "Read the concept and example.",
          "Identify what the case proves and what remains unknown.",
          "Choose the next action, then check the independent concept question."
        ],
        "exercise": {
          "prompt": "A wrapper needs to forward several original arguments, including one containing spaces. Choose the most appropriate next step.",
          "options": [
            "Join everything into one unreviewed command string.",
            "Assume \"$*\" always forwards the original separate arguments.",
            "Use a documented boundary-preserving expansion such as \"$@\"."
          ],
          "correct": 2,
          "explanation": "Preserving argument boundaries avoids changing the caller’s intended inputs."
        },
        "sources": [
          [
            "Official reading: Positional arguments, $# and quoted \"$@\"",
            "https://tiswww.case.edu/php/chet/bash/bashref.html"
          ]
        ],
        "vendorLab": {
          "title": "Optional external practice",
          "language": "bash",
          "code": "set -- \"Sam Lee\" \"Jo\"\nprintf 'count=%s\\n' \"$#\"\nprintf '[%s]\\n' \"$@\"",
          "requirements": "Use the named shell/tool in an approved isolated practice environment with fictional files or identities. Review every command and required permission first. The website does not execute this lab. Do not paste private output or credentials here."
        }
      },
      {
        "id": "bash-command-substitution",
        "title": "Command substitution and returned text",
        "minutes": 16,
        "language": "scenario",
        "intro": "$(command) captures a command’s standard output as text, removing trailing newline characters.",
        "paragraphs": [
          "$(command) captures a command’s standard output as text, removing trailing newline characters. It does not capture every stream by default and does not turn the text into a safely typed value. Quote the resulting expansion when one ordinary argument is intended.",
          "name=$(printf 'Sam Lee\\n') stores the text Sam Lee. The command’s exit result and diagnostics still need their own handling when relevant."
        ],
        "analogy": "Connect the observed result to the rule that explains it, then verify the next step.",
        "takeaways": [
          "Captured output is text with specific newline and stream behaviour.",
          "Read the linked command or platform documentation before using an unfamiliar option.",
          "Keep practice work in the named lab and record the result rather than assuming success."
        ],
        "gotcha": "Browser cases check reasoning. External commands and administration are not executed by this page.",
        "example": "A captured value contains spaces and is later expanded as one intended path argument.",
        "steps": [
          "Read the concept and example.",
          "Identify what the case proves and what remains unknown.",
          "Choose the next action, then check the independent concept question."
        ],
        "exercise": {
          "prompt": "A captured value contains spaces and is later expanded as one intended path argument. Choose the most appropriate next step.",
          "options": [
            "Assume command substitution preserves every trailing newline and every stream.",
            "Execute the captured text as new code to inspect it.",
            "Quote the expansion and separately handle the command’s documented result."
          ],
          "correct": 2,
          "explanation": "Captured output is text with specific newline and stream behaviour."
        },
        "sources": [
          [
            "Official reading: Command substitution and returned text",
            "https://tiswww.case.edu/php/chet/bash/bashref.html"
          ]
        ],
        "vendorLab": {
          "title": "Optional external practice",
          "language": "bash",
          "code": "name=$(printf 'Sam Lee\\n')\nprintf '[%s]\\n' \"$name\"",
          "requirements": "Use the named shell/tool in an approved isolated practice environment with fictional files or identities. Review every command and required permission first. The website does not execute this lab. Do not paste private output or credentials here."
        }
      },
      {
        "id": "bash-read-lines",
        "title": "while read, IFS, and backslashes",
        "minutes": 16,
        "language": "scenario",
        "intro": "read consumes text into variables under its splitting and escape rules.",
        "paragraphs": [
          "read consumes text into variables under its splitting and escape rules. A common line-reading pattern uses IFS= and read -r to preserve relevant whitespace and literal backslashes. It is still a text-line operation, not a general structured-file parser.",
          "A CSV field can contain a quoted newline, so one physical line need not equal one CSV record. Choose parsing tools from the file’s actual format."
        ],
        "analogy": "Connect the observed result to the rule that explains it, then verify the next step.",
        "takeaways": [
          "Input reading has a contract; preserve the data the task actually needs.",
          "Read the linked command or platform documentation before using an unfamiliar option.",
          "Keep practice work in the named lab and record the result rather than assuming success."
        ],
        "gotcha": "Browser cases check reasoning. External commands and administration are not executed by this page.",
        "example": "A text file contains literal backslashes that an ordinary read invocation interprets.",
        "steps": [
          "Read the concept and example.",
          "Identify what the case proves and what remains unknown.",
          "Choose the next action, then check the independent concept question."
        ],
        "exercise": {
          "prompt": "A text file contains literal backslashes that an ordinary read invocation interprets. Choose the most appropriate next step.",
          "options": [
            "Use an intentional read mode such as read -r for the line-preservation task.",
            "Assume every read form preserves the same bytes.",
            "Treat every JSON document as unrelated whitespace tokens."
          ],
          "correct": 0,
          "explanation": "Input reading has a contract; preserve the data the task actually needs."
        },
        "sources": [
          [
            "Official reading: while read, IFS, and backslashes",
            "https://tiswww.case.edu/php/chet/bash/bashref.html"
          ]
        ],
        "vendorLab": {
          "title": "Optional external practice",
          "language": "bash",
          "code": "printf 'one\\ntwo\\n' | while IFS= read -r line; do\n    printf '[%s]\\n' \"$line\"\ndone",
          "requirements": "Use the named shell/tool in an approved isolated practice environment with fictional files or identities. Review every command and required permission first. The website does not execute this lab. Do not paste private output or credentials here."
        }
      }
    ]
  },
  {
    "id": "more-4",
    "title": "Arrays, functions, and patterns",
    "tagline": "One concept, a concrete example, and a checked case.",
    "color": "#a6c8dc",
    "lessons": [
      {
        "id": "bash-arrays",
        "title": "Bash arrays, indexes, and element expansion",
        "minutes": 16,
        "language": "scenario",
        "intro": "A Bash indexed array stores ordered elements at indexes, commonly beginning at 0.",
        "paragraphs": [
          "A Bash indexed array stores ordered elements at indexes, commonly beginning at 0. ${array[0]} reads an element. Quoted \"${array[@]}\" expands separate elements while preserving their boundaries. Bash arrays are not a feature to assume in generic POSIX sh.",
          "names=(\"Sam Lee\" \"Jo\") contains two elements, not three. ${#names[@]} counts elements, while the text length of one element is a different measurement."
        ],
        "analogy": "Connect the observed result to the rule that explains it, then verify the next step.",
        "takeaways": [
          "Array elements and whitespace-separated words are different structures.",
          "Read the linked command or platform documentation before using an unfamiliar option.",
          "Keep practice work in the named lab and record the result rather than assuming success."
        ],
        "gotcha": "Browser cases check reasoning. External commands and administration are not executed by this page.",
        "example": "An array contains one name with a space and a second name without one.",
        "steps": [
          "Read the concept and example.",
          "Identify what the case proves and what remains unknown.",
          "Choose the next action, then check the independent concept question."
        ],
        "exercise": {
          "prompt": "An array contains one name with a space and a second name without one. Choose the most appropriate next step.",
          "options": [
            "Run the array script with an arbitrary sh implementation.",
            "Expand its elements with appropriate quoting to preserve the two values.",
            "Assume the number of whitespace words equals the number of elements."
          ],
          "correct": 1,
          "explanation": "Array elements and whitespace-separated words are different structures."
        },
        "sources": [
          [
            "Official reading: Bash arrays, indexes, and element expansion",
            "https://tiswww.case.edu/php/chet/bash/bashref.html"
          ]
        ],
        "vendorLab": {
          "title": "Optional external practice",
          "language": "bash",
          "code": "names=(\"Sam Lee\" \"Jo\")\nprintf 'count=%s\\n' \"${#names[@]}\"\nprintf '[%s]\\n' \"${names[@]}\"",
          "requirements": "Use the named shell/tool in an approved isolated practice environment with fictional files or identities. Review every command and required permission first. The website does not execute this lab. Do not paste private output or credentials here."
        }
      },
      {
        "id": "bash-functions",
        "title": "Functions, local variables, output, and return status",
        "minutes": 16,
        "language": "scenario",
        "intro": "A Bash function groups reusable commands.",
        "paragraphs": [
          "A Bash function groups reusable commands. Its positional arguments belong to that call. local creates a function-local variable in Bash; return supplies an exit status, not a Python-style arbitrary returned string. Ordinary result text can be emitted on standard output.",
          "A caller can capture a function’s printed result using command substitution and separately check its success status. Mixing diagnostic messages into result output can break that caller."
        ],
        "analogy": "Connect the observed result to the rule that explains it, then verify the next step.",
        "takeaways": [
          "Bash function output and return status are different channels.",
          "Read the linked command or platform documentation before using an unfamiliar option.",
          "Keep practice work in the named lab and record the result rather than assuming success."
        ],
        "gotcha": "Browser cases check reasoning. External commands and administration are not executed by this page.",
        "example": "A function uses return 25 expecting its caller to receive the text 25 as a calculation result.",
        "steps": [
          "Read the concept and example.",
          "Identify what the case proves and what remains unknown.",
          "Choose the next action, then check the independent concept question."
        ],
        "exercise": {
          "prompt": "A function uses return 25 expecting its caller to receive the text 25 as a calculation result. Choose the most appropriate next step.",
          "options": [
            "Mix private diagnostic messages into the result stream without a policy.",
            "Separate printed data from the function’s status contract.",
            "Assume Bash return behaves exactly like Python return for any value."
          ],
          "correct": 1,
          "explanation": "Bash function output and return status are different channels."
        },
        "sources": [
          [
            "Official reading: Functions, local variables, output, and return status",
            "https://tiswww.case.edu/php/chet/bash/bashref.html"
          ]
        ],
        "vendorLab": {
          "title": "Optional external practice",
          "language": "bash",
          "code": "greet() {\n    local name=\"$1\"\n    printf 'Hello, %s\\n' \"$name\"\n}\ngreet \"Sam\"",
          "requirements": "Use the named shell/tool in an approved isolated practice environment with fictional files or identities. Review every command and required permission first. The website does not execute this lab. Do not paste private output or credentials here."
        }
      },
      {
        "id": "bash-globs-regex",
        "title": "Globs, regular expressions, and literal file names",
        "minutes": 16,
        "language": "scenario",
        "intro": "A glob is a shell filename pattern such as *.txt.",
        "paragraphs": [
          "A glob is a shell filename pattern such as *.txt. A regular expression is a different pattern language used by tools and constructs under their own rules. Quoting can prevent shell expansion when a pattern or literal must be passed to a command unchanged.",
          "grep -E receives a regular expression; the shell first parses the command. A file name containing brackets or spaces must be handled as a name, rather than accidentally treated as a pattern."
        ],
        "analogy": "Connect the observed result to the rule that explains it, then verify the next step.",
        "takeaways": [
          "Shell expansion and a tool’s own pattern evaluation are separate stages.",
          "Read the linked command or platform documentation before using an unfamiliar option.",
          "Keep practice work in the named lab and record the result rather than assuming success."
        ],
        "gotcha": "Browser cases check reasoning. External commands and administration are not executed by this page.",
        "example": "A search pattern is expanded by the shell before the intended search tool receives it.",
        "steps": [
          "Read the concept and example.",
          "Identify what the case proves and what remains unknown.",
          "Choose the next action, then check the independent concept question."
        ],
        "exercise": {
          "prompt": "A search pattern is expanded by the shell before the intended search tool receives it. Choose the most appropriate next step.",
          "options": [
            "Assume every pattern language interprets all symbols identically.",
            "Rename every user file to avoid understanding literal arguments.",
            "Use appropriate quoting and the tool’s documented pattern mode."
          ],
          "correct": 2,
          "explanation": "Shell expansion and a tool’s own pattern evaluation are separate stages."
        },
        "sources": [
          [
            "Official reading: Globs, regular expressions, and literal file names",
            "https://tiswww.case.edu/php/chet/bash/bashref.html"
          ]
        ],
        "vendorLab": {
          "title": "Optional external practice",
          "language": "bash",
          "code": "printf 'Sam\\nJo\\n' | grep -E '^Sam$'",
          "requirements": "Use the named shell/tool in an approved isolated practice environment with fictional files or identities. Review every command and required permission first. The website does not execute this lab. Do not paste private output or credentials here."
        }
      }
    ]
  },
  {
    "id": "more-5",
    "title": "Parsing, cleanup, and failure policy",
    "tagline": "One concept, a concrete example, and a checked case.",
    "color": "#a6c8dc",
    "lessons": [
      {
        "id": "bash-text-tools",
        "title": "grep, sed, awk, and choosing a parser",
        "minutes": 16,
        "language": "scenario",
        "intro": "grep selects matching text under its pattern mode.",
        "paragraphs": [
          "grep selects matching text under its pattern mode. sed performs supported stream edits. awk processes records and fields with its own language. Their convenience does not make basic delimiter splitting a correct parser for arbitrary CSV, JSON, or XML.",
          "Use an appropriate format-aware tool when quoting, nesting, or embedded separators matter. Check empty input and missing fields instead of assuming one happy-path file represents all records."
        ],
        "analogy": "Connect the observed result to the rule that explains it, then verify the next step.",
        "takeaways": [
          "The parser must implement the input format’s rules.",
          "Read the linked command or platform documentation before using an unfamiliar option.",
          "Keep practice work in the named lab and record the result rather than assuming success."
        ],
        "gotcha": "Browser cases check reasoning. External commands and administration are not executed by this page.",
        "example": "A quoted CSV column contains commas inside its value.",
        "steps": [
          "Read the concept and example.",
          "Identify what the case proves and what remains unknown.",
          "Choose the next action, then check the independent concept question."
        ],
        "exercise": {
          "prompt": "A quoted CSV column contains commas inside its value. Choose the most appropriate next step.",
          "options": [
            "Choose a CSV-aware parser rather than a naive comma field split.",
            "Assume every comma defines a new field regardless of quoting.",
            "Discard inconvenient rows without recording rejection."
          ],
          "correct": 0,
          "explanation": "The parser must implement the input format’s rules."
        },
        "sources": [
          [
            "Official reading: grep, sed, awk, and choosing a parser",
            "https://tiswww.case.edu/php/chet/bash/bashref.html"
          ]
        ],
        "vendorLab": {
          "title": "Optional external practice",
          "language": "bash",
          "code": "printf 'tea 3\\nmug 8\\n' | awk '{print $1}'",
          "requirements": "Use the named shell/tool in an approved isolated practice environment with fictional files or identities. Review every command and required permission first. The website does not execute this lab. Do not paste private output or credentials here."
        }
      },
      {
        "id": "bash-cleanup",
        "title": "Temporary files, traps, and cleanup ownership",
        "minutes": 16,
        "language": "scenario",
        "intro": "A temporary file is a resource with a defined owner and lifetime.",
        "paragraphs": [
          "A temporary file is a resource with a defined owner and lifetime. A trap runs a handler for supported signals or exit conditions. Cleanup must target only resources the script actually created and owns; it is not a reason to recursively remove a guessed directory.",
          "Use an approved unique temporary location and explicitly checked paths. Test success, failure, interruption, and cleanup assumptions without pointing a practice script at real user data."
        ],
        "analogy": "Connect the observed result to the rule that explains it, then verify the next step.",
        "takeaways": [
          "Cleanup requires verified resource ownership and bounded targets.",
          "Read the linked command or platform documentation before using an unfamiliar option.",
          "Keep practice work in the named lab and record the result rather than assuming success."
        ],
        "gotcha": "Browser cases check reasoning. External commands and administration are not executed by this page.",
        "example": "A failure handler proposes deleting a broad shared folder because a temporary variable was empty.",
        "steps": [
          "Read the concept and example.",
          "Identify what the case proves and what remains unknown.",
          "Choose the next action, then check the independent concept question."
        ],
        "exercise": {
          "prompt": "A failure handler proposes deleting a broad shared folder because a temporary variable was empty. Choose the most appropriate next step.",
          "options": [
            "Validate ownership and target boundaries before cleanup and stop if they are unknown.",
            "Treat an empty or unchecked path as a safe recursive cleanup target.",
            "Suppress every cleanup failure and always report success."
          ],
          "correct": 0,
          "explanation": "Cleanup requires verified resource ownership and bounded targets."
        },
        "sources": [
          [
            "Official reading: Temporary files, traps, and cleanup ownership",
            "https://tiswww.case.edu/php/chet/bash/bashref.html"
          ]
        ],
        "vendorLab": {
          "title": "Optional external practice",
          "language": "bash",
          "code": "help trap",
          "requirements": "Use the named shell/tool in an approved isolated practice environment with fictional files or identities. Review every command and required permission first. The website does not execute this lab. Do not paste private output or credentials here."
        }
      },
      {
        "id": "bash-error-policy",
        "title": "Error policies, pipefail, and ShellCheck",
        "minutes": 16,
        "language": "scenario",
        "intro": "set -e has context-dependent exceptions and is not a universal automatic error-handling policy.",
        "paragraphs": [
          "set -e has context-dependent exceptions and is not a universal automatic error-handling policy. pipefail changes a pipeline’s result under Bash rules. A linter such as ShellCheck identifies common problems, but does not prove the script meets its business contract or safely handles every input.",
          "Choose explicit error boundaries and test documented failure cases. Also state whether the script targets Bash or a portable sh subset, because accepted syntax and semantics differ."
        ],
        "analogy": "Connect the observed result to the rule that explains it, then verify the next step.",
        "takeaways": [
          "Shell options and static checks support, but do not replace, explicit failure contracts and tests.",
          "Read the linked command or platform documentation before using an unfamiliar option.",
          "Keep practice work in the named lab and record the result rather than assuming success."
        ],
        "gotcha": "Browser cases check reasoning. External commands and administration are not executed by this page.",
        "example": "A script relies only on set -e and assumes every failing command in every condition must stop it.",
        "steps": [
          "Read the concept and example.",
          "Identify what the case proves and what remains unknown.",
          "Choose the next action, then check the independent concept question."
        ],
        "exercise": {
          "prompt": "A script relies only on set -e and assumes every failing command in every condition must stop it. Choose the most appropriate next step.",
          "options": [
            "Treat a clean linter result as proof of production correctness.",
            "Review the documented contexts and add deliberate handling at required boundaries.",
            "Claim set -e proves every failure path was tested."
          ],
          "correct": 1,
          "explanation": "Shell options and static checks support, but do not replace, explicit failure contracts and tests."
        },
        "sources": [
          [
            "Official reading: Error policies, pipefail, and ShellCheck",
            "https://www.shellcheck.net/"
          ]
        ]
      }
    ]
  }
];
export const lessons=modules.flatMap((module,moduleIndex)=>module.lessons.map((lesson,indexInModule)=>({...lesson,moduleId:module.id,moduleTitle:module.title,moduleIndex,indexInModule,color:module.color})));
export const reference=lessons.filter(l=>l.vendorLab).map(l=>({title:l.title,topic:l.moduleTitle,lesson:l.id,code:l.vendorLab.code,note:l.vendorLab.requirements,language:l.vendorLab.language}));
export const exampleInput={};

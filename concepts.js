// Plain-language prerequisite explanations and primary reading links.
export const concepts = [
  {
    "id": "bash-variables-quoting",
    "title": "Bash variables, expansions, and quoting",
    "pattern": "Bash variables|WSL|CMD",
    "explanation": "Bash is a shell and scripting language common on Linux and available in approved environments such as WSL. Assign a variable without spaces around =, and expand it with $name. Single quotes preserve literal text; double quotes allow expansions while preserving argument boundaries for spaces.",
    "example": "A shell expansion can otherwise split text into multiple arguments and can interpret filename patterns. Quote expansions used as ordinary text/path arguments. A script’s interpreter and platform must match its syntax; a .sh filename does not make Bash available in Windows CMD.",
    "reading": "https://tiswww.case.edu/php/chet/bash/bashref.html",
    "lessons": [
      "bash-variables-quoting"
    ]
  },
  {
    "id": "bash-pipes-status",
    "title": "Bash pipes, redirection, and exit status",
    "pattern": "Bash pipes",
    "explanation": "Bash pipelines commonly pass text bytes between commands. A command’s exit status is available as $? immediately afterwards. > redirects output and may overwrite its target; >> appends. The default pipeline status follows the final command, while pipefail changes that rule under Bash’s documented behaviour.",
    "example": "A later successful command can hide an earlier failure if the script checks the wrong status. Capture the result at the relevant boundary and understand pipeline settings. Inspect read-only data first; redirection and scripted file operations have real effects outside the browser.",
    "reading": "https://tiswww.case.edu/php/chet/bash/bashref.html",
    "lessons": [
      "bash-pipes-status"
    ]
  },
  {
    "id": "bash-loops-safe-scripts",
    "title": "Loops, tests, scripts, and planning before changes",
    "pattern": "Loops",
    "explanation": "A loop repeats a block for selected values. A shell script records commands for a chosen interpreter. Tests and exit handling decide what should happen when inputs or commands fail. A dry run must actually avoid changing things; a printed label does not provide that guarantee.",
    "example": "Begin with fictional values and a disposable practice directory. Keep paths quoted, check assumptions, and separate planning from effects. Do not turn an unreviewed recursive deletion or bulk account change into a first scripting exercise. Escalate production automation through normal review and permission controls.",
    "reading": "https://tiswww.case.edu/php/chet/bash/bashref.html",
    "lessons": [
      "bash-loops-safe-scripts"
    ]
  },
  {
    "id": "bash-interpreters",
    "title": "Bash, sh, shebangs, and executable files",
    "pattern": "Bash|POSIX",
    "explanation": "A shell interprets command syntax. Bash supports features that a generic POSIX sh script cannot automatically assume. A shebang such as #!/usr/bin/env bash identifies an interpreter for supported direct execution; executable permission and the launch method also matter.",
    "example": "Running bash practice.sh explicitly chooses Bash. Running sh practice.sh can ignore a Bash-oriented shebang and fail on Bash-specific syntax. A .sh extension does not itself select the interpreter.",
    "reading": "https://tiswww.case.edu/php/chet/bash/bashref.html",
    "lessons": [
      "bash-interpreters"
    ]
  },
  {
    "id": "bash-paths",
    "title": "Working directories, paths, and file names",
    "pattern": "Working directories",
    "explanation": "A path identifies a file or directory. Relative paths are resolved from the process’s current working directory, not automatically from the script’s own folder. Quoting expansions preserves spaces in ordinary path arguments. Filename case sensitivity depends on the underlying environment.",
    "example": "pwd reports the current directory. cd changes it for the current shell; a separately launched script normally cannot change its parent shell’s directory by merely running cd.",
    "reading": "https://tiswww.case.edu/php/chet/bash/bashref.html",
    "lessons": [
      "bash-paths"
    ]
  },
  {
    "id": "bash-files",
    "title": "Files, directories, permissions, and real effects",
    "pattern": "Files",
    "explanation": "ls inspects names; mkdir creates a directory; cp copies; mv moves or renames; rm removes. Permissions govern allowed access and execution. An operation’s scope comes from its exact arguments and options, so a familiar command name does not guarantee a harmless effect.",
    "example": "Start with a disposable practice folder. A wildcard can match more names than expected; inspect a planned target set before any approved removal or bulk operation.",
    "reading": "https://tiswww.case.edu/php/chet/bash/bashref.html",
    "lessons": [
      "bash-files"
    ]
  },
  {
    "id": "bash-streams",
    "title": "Standard output, standard error, and redirection",
    "pattern": "Standard output",
    "explanation": "Standard output carries ordinary results; standard error carries diagnostics. > redirects and can overwrite; >> appends. Redirection order matters because each operation changes a stream’s destination at that point. A pipeline normally connects standard output, not every possible diagnostic stream.",
    "example": "A downstream parser should not accidentally treat a warning as a data row. Store only necessary diagnostics in an approved location, with the expected overwrite and privacy policy.",
    "reading": "https://tiswww.case.edu/php/chet/bash/bashref.html",
    "lessons": [
      "bash-streams"
    ]
  },
  {
    "id": "bash-status-tests",
    "title": "Exit status and if commands",
    "pattern": "Exit status and if commands",
    "explanation": "In Bash, exit status 0 conventionally means success; nonzero values have command-specific meanings. if runs a command or list and chooses a branch from its status. A text value that says true is not the same thing as a command returning status 0.",
    "example": "if grep -q pattern file tests the search command’s result under its contract. Capture $? immediately if you need the previous result, because later commands replace it.",
    "reading": "https://tiswww.case.edu/php/chet/bash/bashref.html",
    "lessons": [
      "bash-status-tests"
    ]
  },
  {
    "id": "bash-condition-syntax",
    "title": "test, brackets, and Bash conditional expressions",
    "pattern": "test",
    "explanation": "[ is a command with argument rules and a closing ] argument. Bash [[ ... ]] is a conditional construct with its own rules. Spaces, quoting, and operators matter; these are not Python expressions or array indexing. Use -n for a non-empty string and appropriate operators for the chosen test.",
    "example": "[ -n \"$name\" ] preserves a possibly empty value as one argument. [[ ... ]] is a Bash feature and should not be assumed in every sh implementation.",
    "reading": "https://tiswww.case.edu/php/chet/bash/bashref.html",
    "lessons": [
      "bash-condition-syntax"
    ]
  },
  {
    "id": "bash-positional-arguments",
    "title": "Positional arguments, $# and quoted \"$@\"",
    "pattern": "Positional arguments",
    "explanation": "Positional arguments supply values to a script or function. $1 is the first; $# counts them. Quoted \"$@\" expands to separate arguments while preserving each argument’s boundary. Quoted \"$*\" joins them using the applicable separator, so the two are not interchangeable.",
    "example": "A single argument \"Sam Lee\" should remain one value when passed onward. for value in \"$@\" handles the supplied arguments separately.",
    "reading": "https://tiswww.case.edu/php/chet/bash/bashref.html",
    "lessons": [
      "bash-positional-arguments"
    ]
  },
  {
    "id": "bash-command-substitution",
    "title": "Command substitution and returned text",
    "pattern": "Command substitution and returned text",
    "explanation": "$(command) captures a command’s standard output as text, removing trailing newline characters. It does not capture every stream by default and does not turn the text into a safely typed value. Quote the resulting expansion when one ordinary argument is intended.",
    "example": "name=$(printf 'Sam Lee\\n') stores the text Sam Lee. The command’s exit result and diagnostics still need their own handling when relevant.",
    "reading": "https://tiswww.case.edu/php/chet/bash/bashref.html",
    "lessons": [
      "bash-command-substitution"
    ]
  },
  {
    "id": "bash-read-lines",
    "title": "while read, IFS, and backslashes",
    "pattern": "while read|IFS|CSV",
    "explanation": "read consumes text into variables under its splitting and escape rules. A common line-reading pattern uses IFS= and read -r to preserve relevant whitespace and literal backslashes. It is still a text-line operation, not a general structured-file parser.",
    "example": "A CSV field can contain a quoted newline, so one physical line need not equal one CSV record. Choose parsing tools from the file’s actual format.",
    "reading": "https://tiswww.case.edu/php/chet/bash/bashref.html",
    "lessons": [
      "bash-read-lines"
    ]
  },
  {
    "id": "bash-arrays",
    "title": "Bash arrays, indexes, and element expansion",
    "pattern": "Bash arrays|POSIX",
    "explanation": "A Bash indexed array stores ordered elements at indexes, commonly beginning at 0. ${array[0]} reads an element. Quoted \"${array[@]}\" expands separate elements while preserving their boundaries. Bash arrays are not a feature to assume in generic POSIX sh.",
    "example": "names=(\"Sam Lee\" \"Jo\") contains two elements, not three. ${#names[@]} counts elements, while the text length of one element is a different measurement.",
    "reading": "https://tiswww.case.edu/php/chet/bash/bashref.html",
    "lessons": [
      "bash-arrays"
    ]
  },
  {
    "id": "bash-functions",
    "title": "Functions, local variables, output, and return status",
    "pattern": "Functions",
    "explanation": "A Bash function groups reusable commands. Its positional arguments belong to that call. local creates a function-local variable in Bash; return supplies an exit status, not a Python-style arbitrary returned string. Ordinary result text can be emitted on standard output.",
    "example": "A caller can capture a function’s printed result using command substitution and separately check its success status. Mixing diagnostic messages into result output can break that caller.",
    "reading": "https://tiswww.case.edu/php/chet/bash/bashref.html",
    "lessons": [
      "bash-functions"
    ]
  },
  {
    "id": "bash-globs-regex",
    "title": "Globs, regular expressions, and literal file names",
    "pattern": "Globs",
    "explanation": "A glob is a shell filename pattern such as *.txt. A regular expression is a different pattern language used by tools and constructs under their own rules. Quoting can prevent shell expansion when a pattern or literal must be passed to a command unchanged.",
    "example": "grep -E receives a regular expression; the shell first parses the command. A file name containing brackets or spaces must be handled as a name, rather than accidentally treated as a pattern.",
    "reading": "https://tiswww.case.edu/php/chet/bash/bashref.html",
    "lessons": [
      "bash-globs-regex"
    ]
  },
  {
    "id": "bash-text-tools",
    "title": "grep, sed, awk, and choosing a parser",
    "pattern": "grep|CSV|JSON|XML",
    "explanation": "grep selects matching text under its pattern mode. sed performs supported stream edits. awk processes records and fields with its own language. Their convenience does not make basic delimiter splitting a correct parser for arbitrary CSV, JSON, or XML.",
    "example": "Use an appropriate format-aware tool when quoting, nesting, or embedded separators matter. Check empty input and missing fields instead of assuming one happy-path file represents all records.",
    "reading": "https://tiswww.case.edu/php/chet/bash/bashref.html",
    "lessons": [
      "bash-text-tools"
    ]
  },
  {
    "id": "bash-cleanup",
    "title": "Temporary files, traps, and cleanup ownership",
    "pattern": "Temporary files",
    "explanation": "A temporary file is a resource with a defined owner and lifetime. A trap runs a handler for supported signals or exit conditions. Cleanup must target only resources the script actually created and owns; it is not a reason to recursively remove a guessed directory.",
    "example": "Use an approved unique temporary location and explicitly checked paths. Test success, failure, interruption, and cleanup assumptions without pointing a practice script at real user data.",
    "reading": "https://tiswww.case.edu/php/chet/bash/bashref.html",
    "lessons": [
      "bash-cleanup"
    ]
  },
  {
    "id": "bash-error-policy",
    "title": "Error policies, pipefail, and ShellCheck",
    "pattern": "Error policies",
    "explanation": "set -e has context-dependent exceptions and is not a universal automatic error-handling policy. pipefail changes a pipeline’s result under Bash rules. A linter such as ShellCheck identifies common problems, but does not prove the script meets its business contract or safely handles every input.",
    "example": "Choose explicit error boundaries and test documented failure cases. Also state whether the script targets Bash or a portable sh subset, because accepted syntax and semantics differ.",
    "reading": "https://www.shellcheck.net/",
    "lessons": [
      "bash-error-policy"
    ]
  }
];

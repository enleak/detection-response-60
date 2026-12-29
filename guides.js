window.PRACTICE_GUIDES = {
  "1": {
    "steps": [
      {
        "title": "Read one attempt at a time",
        "tasks": [
          "Look at the first few names. Predict the number of attempts and the number of people on those lines.",
          "Read the names from the file or copy them into a list. Skip empty lines and keep the original capitalization."
        ],
        "hint": "Print the value you see on one pass through the loop. File lines may include a newline character.",
        "refs": [
          0,
          2
        ],
        "example": {
          "title": "One lap at a time",
          "code": "laps = [\"easy\", \"fast\", \"easy\"]\nfor pace in laps:\n    print(pace)",
          "out": "easy\nfast\neasy",
          "why": "The loop reuses the name `pace` for each item. The repeated pace gets its own turn."
        }
      },
      {
        "title": "Keep a running tally",
        "tasks": [
          "Choose one account and tally its appearances by hand.",
          "Give each name its own count. Run your script on a short list with a repeat before using the full file."
        ],
        "hint": "Trace the first and second appearance of one name. When does the count start over?",
        "refs": [
          1
        ],
        "example": {
          "title": "A changing score",
          "code": "scores = {\"red\": 2, \"blue\": 1}\nscores[\"red\"] += 1\nprint(scores[\"red\"], scores[\"blue\"])",
          "out": "3 1",
          "why": "A dictionary stores a value under a key. Updating one existing score leaves the other score alone."
        }
      },
      {
        "title": "Reconcile the totals",
        "tasks": [
          "Print each name once with its count. Add one final line for all attempts, including repeats.",
          "Compare the sum of the individual counts with the number of nonempty input lines."
        ],
        "hint": "The size of a tally tells you how many names you saw. What would it miss on a busy shift?",
        "refs": [
          3
        ]
      }
    ],
    "explain": "How could a shift with one account have hundreds of attempts?",
    "retry": "Predict the counts for `Jo`, a blank line, `jo` and `Jo`. Try that file separately.",
    "extra": [
      {
        "title": "Reading files",
        "url": "https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files"
      },
      {
        "title": "Looping over pairs",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#looping-techniques"
      }
    ]
  },
  "2": {
    "steps": [
      {
        "title": "Read a login record",
        "tasks": [
          "Load the JSON file and inspect the type of the outer object.",
          "Pick one login. Read its four fields and check the Python type of `success`."
        ],
        "hint": "A file handle, JSON text and the decoded object are three different things. Check which one you have.",
        "refs": [
          2,
          0
        ],
        "example": {
          "title": "From JSON to Python",
          "code": "import json\nticket = json.loads('{\"used\": false}')\nprint(type(ticket).__name__)\nprint(ticket[\"used\"], type(ticket[\"used\"]).__name__)",
          "out": "dict\nFalse bool",
          "why": "JSON text uses lowercase `false`. Decoding creates a Python Boolean. Use `load` for a file and `loads` for a string."
        }
      },
      {
        "title": "Choose the failed attempts",
        "tasks": [
          "Predict which of the first few rows you would keep. Include repeated deliveries.",
          "Inspect every attempt and select by the Boolean result. Keep all fields on each selected record."
        ],
        "hint": "The text `'False'` is a nonempty string. Test a decoded value directly before assuming it contains text.",
        "refs": [
          1,
          3
        ]
      },
      {
        "title": "Preserve the evidence",
        "tasks": [
          "Return the failed records in their original order. Print their count.",
          "Compare a returned record with the matching input. Check that your original list still contains all attempts."
        ],
        "hint": "A list can hold full dictionaries. Appending only a name drops the fields an analyst needs later.",
        "refs": [
          4
        ]
      }
    ],
    "explain": "Why could the number of failed rows exceed the number of accounts with failures?",
    "retry": "Add a duplicate of one failed row to a copy. Predict the change in the count and where the copy will appear.",
    "extra": [
      {
        "title": "Loading a JSON file",
        "url": "https://docs.python.org/3/library/json.html#json.load"
      },
      {
        "title": "Conditions",
        "url": "https://docs.python.org/3/tutorial/controlflow.html#if-statements"
      },
      {
        "title": "Adding to a list",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#more-on-lists"
      }
    ]
  },
  "3": {
    "steps": [
      {
        "title": "Decide what counts as a replay",
        "tasks": [
          "Find two records with the same ID. Compare their remaining fields.",
          "Contrast those with two different IDs that share a username or IP. Predict which records should survive."
        ],
        "hint": "Look at what the collector uses to identify an event. A busy user can legitimately sign in twice.",
        "refs": [
          0
        ]
      },
      {
        "title": "Remember what you have seen",
        "tasks": [
          "Walk through the records in file order. Track which IDs have appeared so far.",
          "Keep the complete first record for each ID. Preserve the order in which those IDs first appeared."
        ],
        "hint": "Decide whether an ID is new before changing the collection that remembers it.",
        "refs": [
          0,
          2
        ],
        "example": {
          "title": "One label or many letters?",
          "code": "badges = set()\nbadges.add(\"VIP\")\nbadges.add(\"VIP\")\nprint(len(badges))\nprint(len(set(\"VIP\")))",
          "out": "1\n3",
          "why": "Adding a string treats it as one member. The set constructor walks through the characters of a string."
        }
      },
      {
        "title": "Account for every row",
        "tasks": [
          "Return the kept records and report how many rows you removed.",
          "Pass the result through your cleanup again. Compare the order, contents and removal count with the first run."
        ],
        "hint": "A helper function makes it easy to repeat the same operation on a different list. Each run needs its own history.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "Why would returning only the distinct IDs lose information even if their count were correct?",
    "retry": "Give the last row an earlier ID and a different username in a copy. Predict which username the cleaned record will show.",
    "extra": [
      {
        "title": "Adding to a list",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#more-on-lists"
      }
    ]
  },
  "4": {
    "steps": [
      {
        "title": "Read one login",
        "tasks": [
          "Load the JSON array. Inspect the first event and identify the two fields needed for a shared address report.",
          "Walk through every event, including successful attempts. Print a username beside its IP to check the pairing."
        ],
        "hint": "The loop variable receives one whole event. A quoted key names a field inside that event.",
        "refs": [
          2,
          3
        ],
        "example": {
          "title": "Reading a team roster",
          "code": "roster = [{\"team\": \"Blue\", \"name\": \"Alex\"}]\nfor player in roster:\n    print(player[\"name\"])",
          "out": "Alex",
          "why": "The list supplies one dictionary. The loop gives it a temporary name, and the brackets retrieve one value."
        }
      },
      {
        "title": "Group users by address",
        "tasks": [
          "Sketch the entry for one IP after two different people use it. Decide what the key represents and what the value must remember.",
          "Build the groups. Keep one copy of each username per IP, even when the same person makes several attempts.",
          "Inspect a group after a repeat and again after a new person appears. Check that the earlier names survived."
        ],
        "hint": "Creating a new collection and adding to an existing one happen at different times. Trace the second visit to the same IP. Did you replace what was already there?",
        "refs": [
          0,
          1
        ],
        "example": {
          "title": "One person, several sports",
          "code": "sports = {\"Alex\": {\"Boxing\"}}\nsports[\"Alex\"].add(\"Swimming\")\nsports[\"Alex\"].add(\"Boxing\")\nprint(sorted(sports[\"Alex\"]))",
          "out": "['Boxing', 'Swimming']",
          "why": "The value under `\"Alex\"` is a set. `.add()` changes it in place and returns `None`. An empty set is `set()`. Empty braces make a dictionary."
        },
        "concept": "A dictionary keeps one value per key. That value can itself hold several items. A set keeps each distinct item once."
      },
      {
        "title": "Filter the report",
        "tasks": [
          "Inspect each IP together with its collection of names. Count the people in that group.",
          "Display only addresses with at least two distinct usernames. Keep the full grouping intact."
        ],
        "hint": "Check what your print statement receives. Printing the whole dictionary repeats all the groups each time one group qualifies.",
        "refs": [
          4,
          5
        ],
        "example": {
          "title": "Unpack a pair",
          "code": "teams = {\"Gold\": [\"Paz\", \"Lee\"], \"Red\": [\"Bo\"]}\nfor team, players in teams.items():\n    print(team, len(players))",
          "out": "Gold 2\nRed 1",
          "why": "Each pair from `.items()` splits into two variables. Iterating directly over a dictionary would supply just the keys."
        }
      },
      {
        "title": "Sort and format each line",
        "tasks": [
          "Order qualifying IPs alphabetically. Sort the usernames within each group separately.",
          "Print one line per address with a comma and space between names. Compare the formatting with the fictional output below."
        ],
        "hint": "A set has no `.sort()` method. `sorted()` accepts an iterable and returns a new list. Decide which collection needs sorting at each point.",
        "refs": [
          6,
          7
        ],
        "example": {
          "title": "Format the sports list",
          "code": "hobbies = [\"Swimming\", \"Boxing\", \"Football\"]\nordered = sorted(hobbies)\nprint(\", \".join(ordered))",
          "out": "Boxing, Football, Swimming",
          "why": "The string before `.join()` is the separator. It goes between names, with no brackets or trailing comma."
        }
      }
    ],
    "explain": "Why can one person appear under two addresses while repeated attempts from a single address count once?",
    "retry": "Choose an IP used by one person. Predict what happens if you add another attempt by that person, then an attempt by someone new. Try each change on a copy.",
    "extra": [
      {
        "title": "Loading a JSON file",
        "url": "https://docs.python.org/3/library/json.html#json.load"
      },
      {
        "title": "Loop variables",
        "url": "https://docs.python.org/3/tutorial/controlflow.html#for-statements"
      },
      {
        "title": "Looping over pairs",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#looping-techniques"
      },
      {
        "title": "Counting with len",
        "url": "https://docs.python.org/3/library/functions.html#len"
      },
      {
        "title": "Sorted lists",
        "url": "https://docs.python.org/3/library/functions.html#sorted"
      },
      {
        "title": "Joining strings",
        "url": "https://docs.python.org/3/library/stdtypes.html#str.join"
      }
    ]
  },
  "5": {
    "steps": [
      {
        "title": "Define a failure",
        "tasks": [
          "Start from the raw file and choose a positive limit of two. Review a few rows by hand.",
          "Decide which attempts contribute to the ranking. Count each failed delivery, including repeats."
        ],
        "hint": "The previous exercise counted distinct names. Here two failures for one name can both matter.",
        "refs": [
          2,
          3
        ]
      },
      {
        "title": "Tally failures by account",
        "tasks": [
          "Keep an individual failure total for each username. Check what happens on its first and next failure.",
          "Inspect the totals before ranking. Leave out names that only had successful attempts."
        ],
        "hint": "Compare the sum of your totals with a count of the failed rows. A count of dictionary keys measures something else.",
        "refs": [
          1
        ],
        "example": {
          "title": "Updating a scoreboard",
          "code": "score = {\"Owls\": 4}\nscore[\"Owls\"] += 2\nprint(score.get(\"Owls\", 0))\nprint(score.get(\"Foxes\", 0))",
          "out": "6\n0",
          "why": "The second argument to `.get()` is a fallback for a missing key. Looking up the fallback leaves the dictionary alone."
        }
      },
      {
        "title": "Rank and break ties",
        "tasks": [
          "Arrange the accounts from most failures to fewest. For equal counts, put names in alphabetical order.",
          "Test a tie with the names arriving in reverse alphabetical order."
        ],
        "hint": "If you reverse a whole ordering, what happens to names with equal scores? Check the tie separately.",
        "refs": [
          0
        ],
        "example": {
          "title": "Choosing a sort key",
          "code": "words = [\"lime\", \"fig\", \"pear\"]\nprint(sorted(words, key=len))",
          "out": "['fig', 'lime', 'pear']",
          "why": "The key function supplies the comparison value for each item. Equal lengths keep their earlier order."
        },
        "concept": "A sort key tells Python which value to compare. A stable sort keeps the relative order of tied items."
      },
      {
        "title": "Return a short list",
        "tasks": [
          "Return at most the requested number of accounts with their counts. Check that the highest count comes first.",
          "Try a limit larger than the number of eligible accounts. Check for repeated names or invented rows."
        ],
        "hint": "Think about the point at which you have enough information to select the top accounts.",
        "refs": [
          4
        ]
      }
    ],
    "explain": "Why can limiting the input to two events produce the wrong top two accounts?",
    "retry": "Create three tied accounts in a separate file and set the limit to two. Predict which name will be left out, then reverse the input.",
    "extra": [
      {
        "title": "Loading a JSON file",
        "url": "https://docs.python.org/3/library/json.html#json.load"
      },
      {
        "title": "Conditions",
        "url": "https://docs.python.org/3/tutorial/controlflow.html#if-statements"
      },
      {
        "title": "List slicing",
        "url": "https://docs.python.org/3/tutorial/introduction.html#lists"
      }
    ]
  },
  "6": {
    "steps": [
      {
        "title": "Design a fair comparison",
        "tasks": [
          "Pick a present IP, a missing IP and a repeat of the first. Write down the usernames you expect for each query.",
          "Use exactly the same input and query order for both implementations. Decide how to count one raw record inspection."
        ],
        "hint": "A repeated question still needs an answer. A dictionary keyed by question alone can hide repeated queries.",
        "refs": [
          0
        ]
      },
      {
        "title": "Measure two approaches",
        "tasks": [
          "Write one version that can reread the events on each query. Count the raw rows it inspects.",
          "Write a second version that can inspect each raw row only once across the entire batch. Count its setup work too."
        ],
        "hint": "Consider what information can outlive the first query. Distinguish the cost of preparing it from the cost of using it.",
        "refs": [
          0,
          1
        ],
        "example": {
          "title": "Count visits to the price list",
          "code": "visits = 0\nfor price in [1, 8, 2]:\n    visits += 1\n    if price > 5:\n        print(price)\nprint(\"visits\", visits)",
          "out": "8\nvisits 3",
          "why": "The counter includes every item inspected. Counting only the printed prices would hide work."
        }
      },
      {
        "title": "Compare results and costs",
        "tasks": [
          "For every query, compare the two sorted lists of unique names. Confirm that a miss returns an empty list.",
          "Report raw inspections, extra information retained and the separate cost of ordering each answer."
        ],
        "hint": "Two versions can return identical answers and do very different amounts of work. Include temporary collections in your comparison.",
        "refs": [
          2
        ]
      }
    ],
    "explain": "What grows in memory if you keep the number of IPs fixed but add new usernames to each IP?",
    "retry": "Predict how the two inspection counts change if you repeat your query sequence ten times. Then measure.",
    "extra": [
      {
        "title": "Sorted lists",
        "url": "https://docs.python.org/3/library/functions.html#sorted"
      }
    ]
  },
  "7": {
    "steps": [
      {
        "title": "Read a CSV record",
        "tasks": [
          "Inspect the header. Identify the four fields and predict how a quoted comma should be read.",
          "Read the file as CSV. Number data records from 1, excluding the header."
        ],
        "hint": "A comma inside quotes belongs to one field. Compare the parsed source with the original text.",
        "refs": [
          0,
          2
        ],
        "example": {
          "title": "A label with a comma",
          "code": "import csv\nlines = [\"item,colour\", 'hat,\"red, blue\"']\nrow = next(csv.DictReader(lines))\nprint(row[\"colour\"])\nprint(len(row))",
          "out": "red, blue\n2",
          "why": "A CSV reader understands quoting. Splitting the line at every comma would create a spurious field."
        }
      },
      {
        "title": "Check shape and content",
        "tasks": [
          "Inspect how a short record and an extra field appear after parsing. Reject either shape.",
          "For correctly shaped records, require a nonblank value for every field after trimming surrounding whitespace."
        ],
        "hint": "Look at the actual type of a missing field before calling a string method. An extra column may appear under a special key.",
        "refs": [
          0,
          1
        ]
      },
      {
        "title": "Account for rejected records",
        "tasks": [
          "Report accepted and rejected totals plus the data row numbers of the rejected records.",
          "Check that a row with several issues contributes only once and that later rows still get processed."
        ],
        "hint": "Add both totals and compare with the number of data records you read.",
        "refs": []
      }
    ],
    "explain": "Why might the record number in your report differ from the line number in an editor?",
    "retry": "Add one row with a quoted comma and a second with only spaces in a required field. Predict the change in each total.",
    "extra": [
      {
        "title": "Numbering items",
        "url": "https://docs.python.org/3/library/functions.html#enumerate"
      }
    ]
  },
  "8": {
    "steps": [
      {
        "title": "Select usable records",
        "tasks": [
          "Apply the four-field checks from 07. Record the accepted IDs in their original order.",
          "Keep the input untouched and choose a different filename for the JSON export."
        ],
        "hint": "Inspect any short or extra row before transforming its values. Validate first so a bad field cannot stop the export.",
        "refs": [
          0
        ]
      },
      {
        "title": "Normalize without losing detail",
        "tasks": [
          "Trim the four values on each accepted record. Lowercase only the action.",
          "Check a mixed-case value outside the action field. Preserve its case, key name and any internal punctuation."
        ],
        "hint": "String methods return a new string. Check the value in the record you plan to write.",
        "refs": [
          2,
          3
        ],
        "example": {
          "title": "Distinguish cleanup from renaming",
          "code": "label = \"  Blue  Sky \"\nprint(label.strip())\nprint(label.strip().lower())\nprint(repr(label))",
          "out": "Blue  Sky\nblue  sky\n'  Blue  Sky '",
          "why": "Trimming affects the edges. Each transformation returns a value and leaves the original string unchanged."
        }
      },
      {
        "title": "Write and reopen the export",
        "tasks": [
          "Write one JSON array of normalized records to the new file.",
          "Reload it and compare the IDs with your earlier list. Inspect a source that contained a comma."
        ],
        "hint": "A file containing several separate JSON values is different from a file containing one array.",
        "refs": [
          4,
          1
        ]
      }
    ],
    "explain": "Why could lowercasing usernames change the meaning of an investigation?",
    "retry": "Add a valid row with a mixed-case username, a padded action and a quoted source. Predict each exported value.",
    "extra": [
      {
        "title": "Trimming whitespace",
        "url": "https://docs.python.org/3/library/stdtypes.html#str.strip"
      },
      {
        "title": "Lowercasing",
        "url": "https://docs.python.org/3/library/stdtypes.html#str.lower"
      },
      {
        "title": "Writing a JSON file",
        "url": "https://docs.python.org/3/library/json.html#json.dump"
      }
    ]
  },
  "9": {
    "steps": [
      {
        "title": "Keep track of source lines",
        "tasks": [
          "Find the beginning and end of one JSON value. Record the physical line number before parsing.",
          "Read a line at a time, starting at 1. Preserve the order of records that survive."
        ],
        "hint": "Treat a newline as a record boundary. A malformed line must not swallow the next record.",
        "refs": [
          2,
          0
        ]
      },
      {
        "title": "Separate two kinds of failure",
        "tasks": [
          "Distinguish a line that cannot be decoded from a valid JSON value of the wrong type.",
          "Test one broken line between two good ones. Confirm the last object still reaches your output."
        ],
        "hint": "A successful parse might produce a list, a scalar or null. Check the top-level type before you read any fields.",
        "refs": [
          1,
          3
        ],
        "example": {
          "title": "One bad entry in a score sheet",
          "code": "for entry in [\"10\", \"absent\", \"7\"]:\n    try:\n        print(int(entry))\n    except ValueError:\n        print(\"unscored\")",
          "out": "10\nunscored\n7",
          "why": "Each conversion has its own error boundary. A specific exception is handled without skipping the rest of the sheet."
        }
      },
      {
        "title": "Return both results",
        "tasks": [
          "Return the decoded objects with their original fields, even if a nested value looks unusual.",
          "List each rejected line number once with `invalid_json` or `not_object`. Reconcile both outputs with the number of lines."
        ],
        "hint": "This stage decides whether a line is an object. The next exercise checks its contents.",
        "refs": [
          0
        ]
      }
    ],
    "explain": "Why is a valid JSON array a different problem from a missing closing brace?",
    "retry": "Insert a valid JSON number followed by a valid object. Predict the report and how the remaining line numbers shift.",
    "extra": [
      {
        "title": "Numbering items",
        "url": "https://docs.python.org/3/library/functions.html#enumerate"
      },
      {
        "title": "Checking types",
        "url": "https://docs.python.org/3/library/functions.html#isinstance"
      }
    ]
  },
  "10": {
    "steps": [
      {
        "title": "Inspect the nested actor",
        "tasks": [
          "Use the objects recovered in 09. Sketch the path from a record to its actor’s name.",
          "Check the shape of the actor before reading its name. Try both a missing actor and an explicit null."
        ],
        "hint": "A default value for an absent key does not replace a key whose value is already null.",
        "refs": [
          1,
          0
        ],
        "example": {
          "title": "Missing versus empty",
          "code": "book = {\"editor\": None}\nprint(book.get(\"editor\", \"unknown\"))\nprint(book.get(\"artist\", \"unknown\"))",
          "out": "None\nunknown",
          "why": "A dictionary distinguishes a missing key from an existing key with no assigned value."
        }
      },
      {
        "title": "Test each field independently",
        "tasks": [
          "Require nonblank strings for the ID and actor name. Consider a string made only of spaces.",
          "Require a nonnegative integer count. Test zero and a Boolean separately."
        ],
        "hint": "Truthiness cannot distinguish a legitimate zero from a false flag. Inspect their types.",
        "refs": [
          0,
          2
        ],
        "example": {
          "title": "A flag and a score",
          "code": "print(False == 0)\nprint(type(False).__name__)\nprint(isinstance(False, int))",
          "out": "True\nbool\nTrue",
          "why": "Python treats Boolean values as a subclass of integers. A broad integer check alone can let a flag through."
        }
      },
      {
        "title": "Flatten or explain",
        "tasks": [
          "For valid objects, return only `id`, `user` and `count` at the top level. Use the actor name as the username.",
          "For each rejection, report the object ID and every field that failed. Check a record with two errors."
        ],
        "hint": "Stopping at the first bad field can leave an analyst with an incomplete report.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "What information does a flat record preserve, and what information about the actor is lost?",
    "retry": "Change a count to a numeric string and the actor name to spaces in one copied record. Predict both results.",
    "extra": [
      {
        "title": "Trimming whitespace",
        "url": "https://docs.python.org/3/library/stdtypes.html#str.strip"
      }
    ]
  },
  "11": {
    "steps": [
      {
        "title": "Define an unchanged record",
        "tasks": [
          "Prepare the accepted, normalized records from 08. Keep their original order.",
          "Write down the column names and one record whose source contains a comma."
        ],
        "hint": "Compare with the normalized rows. Comparing with the untouched file would count intended cleanup as a defect.",
        "refs": [
          0
        ]
      },
      {
        "title": "Round-trip the file",
        "tasks": [
          "Write the header and records to a new CSV file. Preserve every field name.",
          "Reload the new file with a CSV reader. Compare its header and parsed field values with your baseline."
        ],
        "hint": "Check how quotes appear on disk and how they appear after parsing. Use the CSV module’s recommended newline handling.",
        "refs": [
          0,
          1
        ]
      },
      {
        "title": "Detect a difference",
        "tasks": [
          "Compare every position and all four fields. Count a record once if any value differs, including unmatched rows at either end.",
          "Report the mismatch count. Repeat with one edited value and then with the final row removed in a separate copy."
        ],
        "hint": "An iterator that stops at the shorter collection cannot see the missing tail.",
        "refs": [
          2
        ],
        "example": {
          "title": "Two unequal playlists",
          "code": "from itertools import zip_longest\nfor pair in zip_longest([\"A\", \"B\"], [\"A\"]):\n    print(pair)",
          "out": "('A', 'A')\n('B', None)",
          "why": "When one playlist runs out, the remaining positions are still visible."
        }
      }
    ],
    "explain": "Why can two files have the same row count but fail a round-trip check?",
    "retry": "Append a copy of the final row to the reloaded file. Predict the new mismatch count.",
    "extra": [
      {
        "title": "Pairing uneven sequences",
        "url": "https://docs.python.org/3/library/itertools.html#itertools.zip_longest"
      }
    ]
  },
  "12": {
    "steps": [
      {
        "title": "Interpret the clock",
        "tasks": [
          "Pick timestamps with different UTC offsets. Predict their order after conversion.",
          "Parse the offset on every row and confirm that the resulting objects know their time zones."
        ],
        "hint": "A trailing `Z` denotes UTC. On older Python versions that reject it, the equivalent offset is `+00:00`.",
        "refs": [
          0,
          2
        ],
        "example": {
          "title": "Two tickets for the same train",
          "code": "from datetime import datetime\na = datetime.fromisoformat(\"2025-04-10T09:00:00+02:00\")\nb = datetime.fromisoformat(\"2025-04-10T07:00:00+00:00\")\nprint(a == b)",
          "out": "True",
          "why": "Two local clock readings can identify the same instant. The offsets explain the difference."
        }
      },
      {
        "title": "Rebuild the order",
        "tasks": [
          "Convert the timestamps to UTC while keeping each ID attached.",
          "Order by the actual instant. Preserve the original order when two times are equal."
        ],
        "hint": "Changing a timezone label alone can move an event to a different instant. Check that the converted time still compares equal to the original.",
        "refs": [
          3,
          1
        ]
      },
      {
        "title": "Check the timeline",
        "tasks": [
          "Print the event IDs and UTC timestamps with an explicit UTC indicator.",
          "Compare input and output IDs. Check that no adjacent timestamp goes backwards."
        ],
        "hint": "Keep simultaneous events even if their displayed timestamps match.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "Why could sorting the original timestamp strings put a later event first?",
    "retry": "Duplicate a timestamp on two different IDs. Swap their input order and predict their relative position in the report.",
    "extra": [
      {
        "title": "Parsing ISO dates",
        "url": "https://docs.python.org/3/library/datetime.html#datetime.datetime.fromisoformat"
      },
      {
        "title": "Converting time zones",
        "url": "https://docs.python.org/3/library/datetime.html#datetime.datetime.astimezone"
      }
    ]
  },
  "13": {
    "steps": [
      {
        "title": "Mark the interval boundaries",
        "tasks": [
          "Use the UTC timeline from 12. Identify the first five-minute interval after UTC midnight.",
          "Sketch where an event one second before a boundary belongs. Repeat for one exactly on the boundary."
        ],
        "hint": "An interval includes its start and excludes its end. A record belongs to exactly one interval.",
        "refs": [
          0
        ],
        "example": {
          "title": "Floor numbers in a lift",
          "code": "for height in [0, 2, 3, 5, 6]:\n    print(height, height // 3)",
          "out": "0 0\n2 0\n3 1\n5 1\n6 2",
          "why": "Each floor spans three metres. Crossing an exact multiple moves the reading to a new floor."
        }
      },
      {
        "title": "Keep the counts separate",
        "tasks": [
          "Exclude successful attempts. Identify the user and the full UTC interval start for each remaining row.",
          "Count failures separately for each user in each interval. Keep different dates distinct."
        ],
        "hint": "If two people fail during the same interval, your report still needs two separate counts.",
        "refs": [
          1
        ]
      },
      {
        "title": "Print the occupied intervals",
        "tasks": [
          "Print user, UTC interval start and failure count for each nonempty group.",
          "Order by interval start and then username. Compare the sum with the number of failed attempts."
        ],
        "hint": "Check the secondary order with two users in the same interval.",
        "refs": [
          2
        ]
      }
    ],
    "explain": "How would your counts change if you anchored the first interval to the first event in the file?",
    "retry": "Add failures a second apart on opposite sides of midnight. Predict the date and start time of each result.",
    "extra": [
      {
        "title": "Sorting by key",
        "url": "https://docs.python.org/3/howto/sorting.html#key-functions"
      }
    ]
  },
  "14": {
    "steps": [
      {
        "title": "Trace a moving window",
        "tasks": [
          "Pick a failure on the UTC timeline. Mark that instant and the instant 300 seconds earlier.",
          "Count the same user’s failures by hand. Include the current event and exclude the exact left boundary."
        ],
        "hint": "The interval ends at the current attempt. A fixed clock boundary does not reset it.",
        "refs": [
          0,
          2
        ],
        "example": {
          "title": "Time between bus stops",
          "code": "from datetime import datetime\na = datetime(2025, 4, 1, 23, 59, 50)\nb = datetime(2025, 4, 2, 0, 0, 10)\nprint((b - a).total_seconds())",
          "out": "20.0",
          "why": "Subtracting complete timestamps preserves elapsed time when the date changes."
        }
      },
      {
        "title": "Keep histories independent",
        "tasks": [
          "Process events in time order. Track which earlier failures still matter to each user.",
          "Check what happens when a success or a second user appears in the middle of a burst."
        ],
        "hint": "A successful attempt does not erase a failure. Age and account ownership decide whether the earlier failure counts.",
        "refs": [
          1
        ],
        "example": {
          "title": "A waiting line",
          "code": "from collections import deque\nline = deque([\"A\", \"B\"])\nline.append(\"C\")\nprint(line.popleft())\nprint(list(line))",
          "out": "A\n['B', 'C']",
          "why": "A double-ended queue can accept arrivals at one end and release the oldest entry at the other."
        }
      },
      {
        "title": "Report each qualifying failure",
        "tasks": [
          "For every failure with at least three in its window, emit the event ID, username and current count.",
          "Compare the output with your hand trace. Keep the report in chronological order."
        ],
        "hint": "A fourth failure can also qualify. This exercise counts every qualifying event.",
        "refs": []
      }
    ],
    "explain": "Why can two failures a few seconds apart land in different fixed buckets but the same rolling window?",
    "retry": "Place one prior failure exactly 300 seconds before a candidate trigger. Move it one second closer and predict the difference.",
    "extra": [
      {
        "title": "Time differences",
        "url": "https://docs.python.org/3/library/datetime.html#timedelta-objects"
      }
    ]
  },
  "15": {
    "steps": [
      {
        "title": "Trace a burst from 14",
        "tasks": [
          "Pick a user with several failures. For each failure, note the prior count still in the last five minutes.",
          "Add a second column for the count including the current attempt. Exclude failures exactly 300 seconds old."
        ],
        "hint": "Recalculate the prior count at the new timestamp. Some events may have aged out since your last row.",
        "refs": [
          0
        ]
      },
      {
        "title": "Distinguish a crossing from a repeat",
        "tasks": [
          "Identify the first attempt that takes an account from below three to three failures.",
          "Keep later qualifying attempts quiet until the prior count drops below the threshold. Maintain this history separately per account."
        ],
        "hint": "An earlier alert does not make a user permanently ineligible. Consider a long gap with no events.",
        "refs": [
          0
        ],
        "example": {
          "title": "A room fills up",
          "code": "capacity = 8\nfor seats in [7, 8, 9, 7]:\n    print(seats, seats >= capacity)",
          "out": "7 False\n8 True\n9 True\n7 False",
          "why": "A room can be full for several observations. Only one of these readings marks the first moment it became full."
        }
      },
      {
        "title": "Test a second burst",
        "tasks": [
          "Return the first triggering ID for each separate burst per user in time order.",
          "Write a small test with one sustained burst, a quiet gap and a new burst. Predict all alert IDs before running it."
        ],
        "hint": "Test the exact IDs as well as the total. Two different sequences can produce the same count.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "How does an alert that fires once per burst differ from one that fires on every qualifying event?",
    "retry": "Insert another user’s failures inside a sustained burst. Predict which of the first user’s alerts should change.",
    "extra": []
  },
  "16": {
    "steps": [
      {
        "title": "Draw the five-minute window",
        "tasks": [
          "Revisit the rule in 14. Mark which end of the window includes an event exactly on its edge.",
          "Pick a few rows from `timeline.csv`. Put them in time order after accounting for UTC offsets."
        ],
        "hint": "Times with different offsets can describe the same instant. Compare elapsed seconds on a common clock.",
        "refs": [
          1
        ]
      },
      {
        "title": "Change one second",
        "tasks": [
          "Make a tiny case where the first and third failures for one user are 299 seconds apart.",
          "Copy it and move the first failure one second earlier. Predict the exact trigger IDs in each case."
        ],
        "hint": "Keep the middle failure away from either edge so only one event changes eligibility.",
        "refs": []
      },
      {
        "title": "Isolate three more cases",
        "tasks": [
          "Interleave failures by two users in one test. In another, put a success between two of one user’s failures.",
          "Add a case with no rows. Write down the expected sequence of IDs for each test."
        ],
        "hint": "A count alone can pass when the wrong account triggers. Give each row its own ID.",
        "refs": [
          0
        ],
        "example": {
          "title": "Check a finishing order",
          "code": "from unittest import TestCase\n\ntimes = {\"Kai\": 14, \"Sol\": 12}\nfinish = sorted(times, key=times.get)\nTestCase().assertEqual(finish, [\"Sol\", \"Kai\"])\nprint(\"Order verified\")",
          "out": "Order verified",
          "why": "The assertion compares the whole list in order. Swap the two expected names to see the failure message."
        },
        "concept": "A regression test records expected behavior now so a later change cannot alter it unnoticed."
      },
      {
        "title": "Prove the tests catch a change",
        "tasks": [
          "Turn all five predictions into automated tests of the rule from 14. Run them offline with one command.",
          "In a temporary copy of the rule, include the left boundary. Confirm a test fails, then restore the rule and rerun."
        ],
        "hint": "Each test needs a fresh event history. Check that the suite also passes in a different order.",
        "refs": [
          0
        ]
      }
    ],
    "explain": "How could two versions of the detector emit the same number of alerts but disagree about which events triggered them?",
    "retry": "Shift every timestamp forward one hour. Predict which trigger IDs will change, then run the suite on the shifted copy."
  },
  "17": {
    "steps": [
      {
        "title": "Inventory the inputs",
        "tasks": [
          "Open `lookups.json` and inspect only the `ips` list. Record each token’s original position.",
          "Mark one repeated address and one token you expect to reject."
        ],
        "hint": "The response keys cannot tell you how many times an address appeared in the input.",
        "refs": []
      },
      {
        "title": "Decide what counts as IPv4",
        "tasks": [
          "Use a local address parser to check each token’s syntax and address family.",
          "Retain rejected tokens separately so a reviewer can see the original values. Keep all checks offline."
        ],
        "hint": "Reserved documentation ranges can be valid IPv4. Reachability is outside this exercise.",
        "refs": [
          0,
          2
        ],
        "example": {
          "title": "A date can look plausible",
          "code": "from datetime import date\n\nfor day in (\"2024-02-29\", \"2025-02-29\"):\n    try:\n        print(date.fromisoformat(day))\n    except ValueError:\n        print(\"Invalid date\")",
          "out": "2024-02-29\nInvalid date",
          "why": "Both strings have the right format. The parser also checks whether that date exists."
        },
        "concept": "An IP parser checks the address structure. Some parsers accept both IPv4 and IPv6."
      },
      {
        "title": "Preserve first appearances",
        "tasks": [
          "Produce the accepted list with each valid address once, in the order you first saw it.",
          "Check that a duplicate valid address appears in neither the rejection list nor a second accepted slot."
        ],
        "hint": "Membership and ordering answer different questions. Which collection remembers whether you have seen a value, and which preserves your chosen order?",
        "refs": [
          1
        ]
      }
    ],
    "explain": "What information would you lose by converting the whole input to a set before validating it?",
    "retry": "Insert a well-formed IPv6 address between two valid IPv4 addresses. Predict both lists under the current IPv4-only rule, then test.",
    "extra": [
      {
        "title": "Python · IPv4 addresses",
        "url": "https://docs.python.org/3/library/ipaddress.html#ipaddress.IPv4Address"
      }
    ]
  },
  "18": {
    "steps": [
      {
        "title": "Choose one reply per address",
        "tasks": [
          "Use the accepted addresses from 17 with the matching version of `lookups.json`.",
          "Inspect only the first object in each address’s `responses` list. Keep all processing local."
        ],
        "hint": "A later reply may succeed after an earlier failure. This report describes only the first attempt.",
        "refs": []
      },
      {
        "title": "Separate transport from status",
        "tasks": [
          "Find the shape of a timeout record. Decide what evidence is available before any status code arrives.",
          "Distinguish `timeout` from `http_error` before inspecting any body. Only a 200 response qualifies for body checks."
        ],
        "hint": "A denied response can carry perfectly valid JSON. Choose the label that describes the first failed check.",
        "refs": [
          0,
          1
        ]
      },
      {
        "title": "Inspect the decoded value",
        "tasks": [
          "Decode the `body` text. Separate malformed JSON from valid JSON with an unexpected structure.",
          "Require a nonempty string region and an integer score from 0 through 10. Check both endpoints."
        ],
        "hint": "An empty object is still syntactically valid JSON. A truth test alone would also discard the legitimate score zero.",
        "refs": [
          2,
          1
        ],
        "example": {
          "title": "Two different JSON values",
          "code": "import json\n\nfor text in ('[\"violin\"]', '{\"instrument\": \"violin\"}'):\n    value = json.loads(text)\n    print(type(value).__name__)",
          "out": "list\ndict",
          "why": "Both strings decode successfully. A program expecting a named field still has to check the resulting structure."
        },
        "concept": "The outer file is already loaded, but each response body is a second piece of JSON stored as text."
      },
      {
        "title": "Report the first failed check",
        "tasks": [
          "Give each IP exactly one outcome from `timeout`, `http_error`, `invalid_json`, `invalid_shape` and `ok`.",
          "Include region and score on successful rows. Compare the report length with the accepted list from 17."
        ],
        "hint": "Can you identify a row for which parsing succeeded but validation failed?",
        "refs": []
      }
    ],
    "explain": "Why could a response with a body that decodes correctly still deserve an HTTP error label?",
    "retry": "Replace a successful body with the JSON text `[]`. Predict which check will fail and verify that the rest of the batch still runs.",
    "extra": [
      {
        "title": "Python · Decoding JSON text",
        "url": "https://docs.python.org/3/library/json.html#json.loads"
      }
    ]
  },
  "19": {
    "steps": [
      {
        "title": "Keep the original positions",
        "tasks": [
          "Start with every entry in `ips`, including repeats and invalid inputs. Number the positions.",
          "Sketch one report row per position, including a final outcome for invalid addresses."
        ],
        "hint": "The unique list from 17 has already discarded information this report needs.",
        "refs": []
      },
      {
        "title": "Trace the attempt budget",
        "tasks": [
          "Treat each local reply list as a sequence of simulated attempts. Reuse the outcome checks from 18.",
          "For each address, predict when to stop. Only a timeout, 429 or 5xx can justify another attempt.",
          "Allow at most three attempts per address and stop when its replies run out. Use no network or real delays."
        ],
        "hint": "The first attempt uses part of the budget. Check both the remaining budget and the remaining replies.",
        "refs": [
          0,
          1
        ],
        "example": {
          "title": "Replay two stock checks",
          "code": "from unittest.mock import Mock\n\nstock = Mock(side_effect=[0, 12])\nprint(stock())\nprint(stock())\nprint(stock.call_count)",
          "out": "0\n12\n2",
          "why": "Each call consumes the next prepared value. A third call would exhaust the sequence."
        }
      },
      {
        "title": "Check cache hits separately",
        "tasks": [
          "Identify the result you can reuse when an address returns after a successful lookup.",
          "Trace one repeated input and verify whether it consumes a simulated reply. Keep failures separate from successful cached results."
        ],
        "hint": "A reused result still occupies a position in the report. Count work at the moment a reply is consumed.",
        "refs": [
          1
        ],
        "concept": "A cache stores a previous result for reuse. A cache hit means you found one."
      },
      {
        "title": "Reconcile the totals",
        "tasks": [
          "Print the final outcomes in input order alongside the original addresses, then report the total simulated calls.",
          "Compare your total with a hand count for one denial, one retry sequence and one successful repeat."
        ],
        "hint": "The number of report rows and the number of simulated calls need not agree.",
        "refs": []
      }
    ],
    "explain": "Why would counting every report row as one call overcount some addresses and undercount others?",
    "retry": "Give a new address a single timeout and no later replies. Predict the call total and final outcome before running the batch."
  },
  "20": {
    "steps": [
      {
        "title": "Prepare an offline preview",
        "tasks": [
          "Locate `query` and `start` in `pages.json`. List which fields belong in the path and which belong in the header.",
          "Use only a made-up local value for `DUMMY_TOKEN`. Keep this exercise offline."
        ],
        "hint": "A header and a query string are separate parts of a request. The placeholder belongs to the configuration only.",
        "refs": [
          1
        ]
      },
      {
        "title": "Test the no-token case",
        "tasks": [
          "Try both a missing placeholder and an empty one.",
          "Check that each produces a configuration error with no path, header or token in the output."
        ],
        "hint": "Inspect what is printed before the error as well as the error message itself.",
        "refs": [
          1
        ]
      },
      {
        "title": "Check the encoded path",
        "tasks": [
          "Build the `/events` path with the supplied query fields and the starting cursor.",
          "Decode the query from the finished path and compare its values to the originals."
        ],
        "hint": "A space and a literal plus sign must survive the round trip as different characters.",
        "refs": [
          0,
          2
        ],
        "example": {
          "title": "Read a bookstore search",
          "code": "from urllib.parse import parse_qs\n\nsearch = \"book=C%2B%2B+Basics\"\nprint(parse_qs(search)[\"book\"])",
          "out": "['C++ Basics']",
          "why": "The encoded plus signs are part of the title. The unescaped plus separates words."
        },
        "concept": "Query encoding protects characters that would otherwise separate fields or change how the value is read."
      },
      {
        "title": "Review what a colleague would see",
        "tasks": [
          "Print the path and an `Authorization` header with the entire value redacted.",
          "Choose a distinctive dummy value and check that it never appears in the preview or error output."
        ],
        "hint": "Printing the original configuration for debugging could expose the very value the preview hides.",
        "refs": []
      }
    ],
    "explain": "What would a successful query round trip prove, and which part of this preview would it leave untested?",
    "retry": "Use a source containing a literal plus sign, a space and an equals sign. Predict the decoded field count and value, then compare.",
    "extra": [
      {
        "title": "Python · Decoding a query string",
        "url": "https://docs.python.org/3/library/urllib.parse.html#urllib.parse.parse_qs"
      }
    ]
  },
  "21": {
    "steps": [
      {
        "title": "Trace the cursor chain",
        "tasks": [
          "Start from `start` in `pages.json` and follow each `next` value through the local `pages` object.",
          "Sketch the order of cursors visited and the IDs returned on each page. Make no external requests."
        ],
        "hint": "A cursor is a label supplied by the previous page. Its spelling may tell you nothing about which page comes next.",
        "refs": [],
        "concept": "A cursor is the key that locates one page of results."
      },
      {
        "title": "Distinguish two kinds of repeats",
        "tasks": [
          "Collect IDs from `items` once each, in first-seen order. Include pages containing only familiar IDs in the visit count.",
          "Track whether a cursor has already been visited before attempting to read that page again."
        ],
        "hint": "An item can appear on two legitimate pages. Repeating an entire cursor means the traversal itself is revisiting a page.",
        "refs": [
          0
        ],
        "example": {
          "title": "Two stamps on one ticket",
          "code": "entries = {\"north\", \"south\"}\ntickets = {\"A7\"}\nprint(\"west\" in entries)\nprint(\"A7\" in tickets)",
          "out": "False\nTrue",
          "why": "A guest can arrive at a new entrance with a familiar ticket. Entrance names and ticket IDs describe different things."
        }
      },
      {
        "title": "Name the stopping reason",
        "tasks": [
          "Return `complete` only for a null next cursor. Distinguish a reference to a missing page from a return to a visited page.",
          "Report the IDs, pages actually read and final state, using `missing_page` or `cycle` for incomplete runs."
        ],
        "hint": "A page containing zero items may still point to another page.",
        "refs": [
          2
        ]
      },
      {
        "title": "Exercise all three exits",
        "tasks": [
          "Run the original data, a copy with the last cursor pointing to the first, and a copy missing a referenced page.",
          "Check the visit count and retained IDs in every case. Confirm each run terminates."
        ],
        "hint": "Failing to finish an export should not erase the evidence collected before the interruption.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "Why can a page with no new IDs be safe to traverse while a repeated cursor is a reason to stop?",
    "retry": "Insert an empty page with a new cursor between two existing pages. Predict which parts of the report will change, then test.",
    "extra": [
      {
        "title": "Python · Leaving a loop",
        "url": "https://docs.python.org/3/tutorial/controlflow.html#break-and-continue-statements"
      }
    ]
  },
  "22": {
    "steps": [
      {
        "title": "Find the table inside the file",
        "tasks": [
          "In an environment with pandas installed, inspect the top-level keys of `findings.json`.",
          "Build a DataFrame from `findings` alone. Compare one source object with the corresponding table row before changing anything."
        ],
        "hint": "The inventory and watch list have different meanings and lengths. Leave them in the source file for now.",
        "refs": [
          2,
          0
        ],
        "example": {
          "title": "One row per class",
          "code": "import pandas as pd\n\nlessons = [{\"room\": \"A\", \"seats\": 4},\n           {\"room\": \"B\", \"seats\": 7}]\ntable = pd.DataFrame(lessons)\nprint(table.shape)\nprint(table[\"room\"].tolist())",
          "out": "(2, 2)\n['A', 'B']",
          "why": "The shape gives the row count first and the column count second. Selecting a named column returns a Series."
        },
        "concept": "A DataFrame is a table with named columns and a row index. Each column has an inferred data type, called a dtype."
      },
      {
        "title": "Inspect the loaded values",
        "tasks": [
          "Display the dimensions and the dtype pandas inferred for each column.",
          "Count nulls per column. Locate a zero score and verify how it contributes to that count."
        ],
        "hint": "A column’s dtype describes the whole column. A cell may still contain a string where you expected a number.",
        "refs": [
          0,
          1
        ]
      },
      {
        "title": "Separate empty names from nulls",
        "tasks": [
          "Find host strings containing only whitespace or no characters. Keep this check separate from the null count.",
          "List the affected source `row` numbers and verify that the stored host values are unchanged."
        ],
        "hint": "The DataFrame index can start at zero even when the source row numbers start at one.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "How can a column show no null values and still contain a host you cannot use?",
    "retry": "On a copy, replace one blank host with a JSON null. Predict the two counts that should move, then rerun your inspection.",
    "extra": [
      {
        "title": "pandas · Installation",
        "url": "https://pandas.pydata.org/docs/getting_started/install.html"
      }
    ]
  },
  "23": {
    "steps": [
      {
        "title": "Protect the source row number",
        "tasks": [
          "Start with the unmodified DataFrame from 22. Follow one `row` number through each check.",
          "Write one short rejection reason for each rule a finding could fail."
        ],
        "hint": "You will need to account for rejected findings after cleaning. A reset table index can conceal a missing source row.",
        "refs": []
      },
      {
        "title": "Normalize and validate hosts",
        "tasks": [
          "Decide how to identify missing hosts before treating anything as text.",
          "Trim surrounding whitespace, lowercase usable names and flag hosts that are still blank."
        ],
        "hint": "Turning a null into a literal string can make it look like an ordinary hostname.",
        "refs": [
          0,
          1
        ]
      },
      {
        "title": "Check scores and issues",
        "tasks": [
          "Convert numeric strings to numbers. Distinguish conversion failures from numbers outside the inclusive range 0 through 10.",
          "Require a nonempty list of issue IDs. Check that a score of zero survives if the other fields are valid."
        ],
        "hint": "A nonempty string can pass a simple truth test even though it is the wrong kind of collection.",
        "refs": [
          2
        ],
        "example": {
          "title": "Read ticket prices",
          "code": "import pandas as pd\n\nprices = pd.Series([\"4.50\", \"free\", \"0\"])\namounts = pd.to_numeric(prices, errors=\"coerce\")\nprint(amounts.isna().tolist())",
          "out": "[False, True, False]",
          "why": "Coercion marks an unparseable value as missing. The string representing zero still converts to a number."
        },
        "concept": "A numeric conversion can turn text into a number or mark an unusable value as missing."
      },
      {
        "title": "Account for every finding",
        "tasks": [
          "Produce the clean table with source row numbers and numeric scores. Produce a second table with rejected row numbers and reasons.",
          "Verify that every original row number occurs exactly once across the two tables."
        ],
        "hint": "Matching the total row count alone cannot reveal one duplicated row that replaced a missing row.",
        "refs": []
      }
    ],
    "explain": "Why might filling conversion failures with zero distort a report that allows a genuine zero score?",
    "retry": "Try otherwise identical findings with scores of `0`, `10` and `10.1`. Predict where each row should land, then check the two tables.",
    "extra": [
      {
        "title": "pandas · Numeric conversion",
        "url": "https://pandas.pydata.org/docs/reference/api/pandas.to_numeric.html"
      }
    ]
  },
  "24": {
    "steps": [
      {
        "title": "Follow a multi-issue row",
        "tasks": [
          "Pick one cleaned row from 23 with multiple entries in `issues`. Sketch one observation for each entry.",
          "Expand the issue lists. Check that each resulting observation keeps its host and score."
        ],
        "hint": "An individual observation has one issue ID. Keep track of how many observations one source row can produce.",
        "refs": [
          0
        ],
        "example": {
          "title": "Unpack a lunch order",
          "code": "import pandas as pd\n\norder = pd.DataFrame({\"table\": [8],\n                      \"dish\": [[\"soup\", \"rice\"]]})\nitems = order.explode(\"dish\")\nprint(items[\"table\"].tolist())\nprint(items[\"dish\"].tolist())",
          "out": "[8, 8]\n['soup', 'rice']",
          "why": "Expanding one list repeats its companion values. Both dishes still belong to the same table."
        },
        "concept": "Expanding a list-valued column turns its entries into separate rows."
      },
      {
        "title": "Resolve repeat observations",
        "tasks": [
          "Find observations with the same host and issue ID. Compare their scores before combining them.",
          "Return one row per distinct host and issue pair with its highest observed score. Retain pairs whose best score is zero."
        ],
        "hint": "The last observation in the file might have a lower score than an earlier one.",
        "refs": [
          1
        ]
      },
      {
        "title": "Count issues across hosts",
        "tasks": [
          "Count distinct issue IDs across the full table, irrespective of the affected host.",
          "Print the pair table and the global count. Check that no pair occurs twice."
        ],
        "hint": "Two hosts can need the same fix. Decide which total measures affected locations and which measures different fixes.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "If the same issue appears on three hosts, how does it contribute to the pair count and the global issue count?",
    "retry": "Copy an existing pair with a lower score and put it last. Predict the effect on both counts and the retained score, then test."
  },
  "25": {
    "steps": [
      {
        "title": "Audit the inventory",
        "tasks": [
          "Load the distinct exposures from 24 and the `inventory` and `watch` arrays from the same dataset.",
          "Check whether any inventory host appears more than once. Stop with a clear error identifying a duplicate before assigning teams."
        ],
        "hint": "Repeated hosts can be normal in the exposure table. The inventory side has a different uniqueness requirement.",
        "refs": [
          0,
          2
        ]
      },
      {
        "title": "Trace who keeps a row",
        "tasks": [
          "Attach a team to every exposure. Give hosts without an owner the label `unassigned`.",
          "Check that inventory-only hosts add no rows and that every original pair keeps its score."
        ],
        "hint": "Before joining, identify which table defines the rows you promised to deliver.",
        "refs": [
          0,
          2
        ],
        "example": {
          "title": "A missing menu entry",
          "code": "import pandas as pd\n\norders = pd.DataFrame({\"item\": [\"tea\", \"milk\"]})\nmenu = pd.DataFrame({\"item\": [\"tea\", \"pie\"]})\njoined = orders.merge(menu, how=\"left\", indicator=True)\nprint(joined[\"_merge\"].tolist())",
          "out": "['both', 'left_only']",
          "why": "The unmatched order remains visible. The menu item nobody ordered does not create a new order."
        },
        "concept": "A join combines records from two tables using values they share."
      },
      {
        "title": "Measure the ownership gap",
        "tasks": [
          "Add a Boolean flag to each pair indicating whether its issue ID is on the watch list.",
          "Count watched pairs that lack an assigned team. Check the result against a manual sample."
        ],
        "hint": "One unowned host can have several watched issues. Decide which unit you are counting before reporting the total.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "Why could a duplicate inventory row distort the watched-pair count even if both copies name the same team?",
    "retry": "Add a duplicate host to the inventory with a different team. Predict what should happen before any report is produced, then run the check.",
    "extra": [
      {
        "title": "pandas · Merge validation",
        "url": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html"
      }
    ]
  },
  "26": {
    "steps": [
      {
        "title": "Define a host summary",
        "tasks": [
          "Use the distinct host and issue pairs from 24. Pick one host and calculate its issue count and highest score by hand.",
          "Count pairs scoring at least 7 for that host. Compare all three measures with your pandas summary."
        ],
        "hint": "High findings are a subset of a host’s findings. A host with no high findings still needs a summary row.",
        "refs": [
          0
        ]
      },
      {
        "title": "Resolve ranking ties",
        "tasks": [
          "Rank hosts by descending `high_count`, then descending `max_score`. Resolve remaining ties by ascending host name.",
          "Print the first host from the ranked table and explain which field decided its position."
        ],
        "hint": "When sort keys have different directions, reversing a completed result can also reverse the alphabetical tie-break.",
        "refs": [
          2
        ],
        "example": {
          "title": "Order a chess leaderboard",
          "code": "import pandas as pd\n\nboard = pd.DataFrame({\"name\": [\"Zoe\", \"Ari\", \"Jan\"],\n                      \"wins\": [2, 2, 3]})\nrank = board.sort_values([\"wins\", \"name\"],\n                         ascending=[False, True])\nprint(rank[\"name\"].tolist())",
          "out": "['Jan', 'Ari', 'Zoe']",
          "why": "Wins decide the first place. Only tied players need the alphabetical comparison."
        },
        "concept": "A secondary sort key decides the order only when the primary values tie."
      },
      {
        "title": "Read the handoff file back",
        "tasks": [
          "Write a CSV with exactly `host`, `issue_count`, `high_count` and `max_score` in ranked order.",
          "Reopen the file and check the header, first host and row count. Reconcile the sum of issue counts with the input pair count."
        ],
        "hint": "Some writers export an extra index by default. Inspect the file itself even if the table looks right on screen.",
        "refs": [
          1,
          3
        ]
      }
    ],
    "explain": "Why would keeping only high-scoring pairs before building the summary change more than the high count?",
    "retry": "Give two fictional hosts the same highest score and high count. Reverse their input order, predict the ranking, then run both copies.",
    "extra": [
      {
        "title": "pandas · Sorting by several fields",
        "url": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.sort_values.html"
      },
      {
        "title": "pandas · Writing CSV files",
        "url": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_csv.html"
      }
    ]
  },
  "27": {
    "steps": [
      {
        "title": "Map the CSV to a table",
        "tasks": [
          "Read the header of `audit.csv` without changing the file. Distinguish the event identifier from the minute offset.",
          "Create an in-memory SQLite database and an `audit` table. Require a unique `id`, integer `minute` and text for the remaining fields."
        ],
        "hint": "An in-memory database belongs to its connection. Keep that connection open for both the import and the query.",
        "refs": [
          0
        ]
      },
      {
        "title": "Load one row, then the rest",
        "tasks": [
          "Bind the values of one row as SQL parameters and inspect what SQLite stored. Import the remaining rows the same way.",
          "Print the imported row count and compare it with the number of data rows in the CSV."
        ],
        "hint": "Column names identify the destination. Values belong in parameters, even when they contain quotes.",
        "refs": [
          2
        ],
        "example": {
          "title": "Bind a book title",
          "code": "import sqlite3\n\ndb = sqlite3.connect(\":memory:\")\ntitle = \"A Writer's Diary\"\nrow = db.execute(\"SELECT length(?)\", (title,)).fetchone()\nprint(row[0])\ndb.close()",
          "out": "16",
          "why": "The apostrophe stays inside the title. The trailing comma makes the argument a one-element tuple."
        },
        "concept": "A parameter is a value passed to SQLite separately from the query text."
      },
      {
        "title": "Check order and uniqueness",
        "tasks": [
          "Query for failed events. Print their IDs in increasing minute order, with ID breaking ties.",
          "In a separate test, attempt to insert an existing ID and verify the database rejects it."
        ],
        "hint": "File order can hide a missing sort. Try hand-ordering two different minutes and two IDs at the same minute.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "How could storing minutes as text put a failure at minute 12 before one at minute 3?",
    "retry": "Add two fictional failures in the same minute in reverse ID order. Predict their positions, then import this copy into a fresh database.",
    "extra": [
      {
        "title": "Python · Binding SQLite parameters",
        "url": "https://docs.python.org/3/library/sqlite3.html#how-to-use-placeholders-to-bind-values-in-sql-queries"
      }
    ]
  },
  "28": {
    "steps": [
      {
        "title": "Choose the denominator",
        "tasks": [
          "Pick one user in the table from 27. Tally every attempt and the subset marked `fail` by hand.",
          "Compute both counts per user in SQL. Check that accounts with only successes remain in the output."
        ],
        "hint": "A filter applied before grouping affects every count, including the denominator.",
        "refs": [
          0,
          1
        ],
        "concept": "An aggregate summarizes many rows. Grouping lets SQL compute a separate summary for each user."
      },
      {
        "title": "Protect fractional rates",
        "tasks": [
          "Compute the failure percentage from the two counts in SQL. Compare one uneven fraction with your hand calculation.",
          "Keep the full rate available for ranking and prepare a separate display value rounded to one decimal place."
        ],
        "hint": "Check what SQLite returns from a division of two integers before rounding the answer.",
        "refs": [
          2
        ],
        "example": {
          "title": "Share a tray of pastries",
          "code": "import sqlite3\n\ndb = sqlite3.connect(\":memory:\")\nprint(db.execute(\"SELECT 5 / 2, 5.0 / 2\").fetchone())\ndb.close()",
          "out": "(2, 2.5)",
          "why": "The first calculation uses integer division. Converting its result afterwards cannot recover the lost fraction."
        }
      },
      {
        "title": "Rank and reconcile",
        "tasks": [
          "Order by the unrounded rate from highest to lowest. Break exact ties by username in ascending order.",
          "Return one row per user with username, attempts, failures and displayed percentage. Check that the attempt counts sum to the number of audit rows."
        ],
        "hint": "Two displayed percentages may look equal even though the original rates are different.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "Why can a report show 100% failures for every listed user after an early filter on failed rows?",
    "retry": "Try two accounts with one failure in 300 attempts and one in 301. Put the higher rate under the alphabetically later name. Predict their order and displayed values, then check.",
    "extra": [
      {
        "title": "SQLite · Arithmetic expressions",
        "url": "https://www.sqlite.org/lang_expr.html"
      }
    ]
  },
  "29": {
    "steps": [
      {
        "title": "Distinguish visits from visitors",
        "tasks": [
          "Select a device from the audit table in 27. List everyone who used it, including unsuccessful attempts.",
          "Compare the number of visits with the number of different users. Sketch the possible two-person combinations."
        ],
        "hint": "Seeing a user twice on one device adds a visit. Think about whether it introduces a new visitor.",
        "refs": [
          1
        ]
      },
      {
        "title": "Compare rows in SQL",
        "tasks": [
          "Work out how to compare two users on the same device. Give each side of the comparison a distinct name.",
          "Inspect a small intermediate result. Mark self-pairs, reversed pairs and repeated pairs separately."
        ],
        "hint": "A table alias gives one reference to a table a local name. The same source can play two roles in a query.",
        "refs": [
          0,
          2
        ],
        "example": {
          "title": "Find a teacher’s mentor",
          "code": "import sqlite3\n\ndb = sqlite3.connect(\":memory:\")\nquery = \"\"\"\nWITH staff(name, mentor) AS (\n  VALUES ('Ari', 'Jo'), ('Jo', NULL)\n)\nSELECT learner.name, tutor.name\nFROM staff AS learner\nJOIN staff AS tutor ON learner.mentor = tutor.name\n\"\"\"\nprint(db.execute(query).fetchone())\ndb.close()",
          "out": "('Ari', 'Jo')",
          "why": "The two aliases describe two roles in the same staff list. Each side contributes a different person."
        },
        "concept": "A self-join compares rows of one table by referring to that table twice."
      },
      {
        "title": "Check each combination",
        "tasks": [
          "Return each device and pair of distinct usernames exactly once, with the alphabetically earlier name first.",
          "Verify that a pair sharing two devices can appear once for each device. Check the effect of repeated visits separately."
        ],
        "hint": "If you compare output rows for equality, the device is part of what makes a row unique.",
        "refs": [
          0
        ]
      }
    ],
    "explain": "Why can a query that removes duplicate rows still report both directions of the same pair?",
    "retry": "On a fresh device, add visits from three users and a repeat visit from one of them. Sketch the expected pairs before running the query.",
    "extra": [
      {
        "title": "SQLite · Joining tables",
        "url": "https://www.sqlite.org/lang_select.html#fromclause"
      }
    ]
  },
  "30": {
    "steps": [
      {
        "title": "Sketch eligible recoveries",
        "tasks": [
          "List every failed event in the audit table from 27, including failures near the end of the shift.",
          "For one failure, list successful events by that account on any device. Mark which occur in strictly later minutes."
        ],
        "hint": "A success in the same minute tells you nothing about the order within that minute. The rule requires a positive delay.",
        "refs": [
          0
        ]
      },
      {
        "title": "Choose the first success",
        "tasks": [
          "Use SQL to compare each failure with its eligible successes. Consider each failure separately, even for repeated users.",
          "Choose the earliest later minute. When successes share that minute, use the alphabetically first success ID."
        ],
        "hint": "One success can explain more than one failure. Check whether your ranking starts over at the right level.",
        "refs": [
          1
        ],
        "example": {
          "title": "Number turns in each game",
          "code": "import sqlite3\n\ndb = sqlite3.connect(\":memory:\")\nquery = \"\"\"\nWITH plays(game, turn) AS (\n  VALUES ('A', 2), ('B', 1), ('A', 1)\n)\nSELECT game, turn, ROW_NUMBER() OVER (\n  PARTITION BY game ORDER BY turn\n)\nFROM plays ORDER BY game, turn\n\"\"\"\nprint(db.execute(query).fetchall())\ndb.close()",
          "out": "[('A', 1, 1), ('A', 2, 2), ('B', 1, 1)]",
          "why": "The row number restarts for each game. Ordering inside the window assigns the numbers, while the final ordering controls the display."
        },
        "concept": "A window function can rank rows within a group without collapsing them into one summary row."
      },
      {
        "title": "Keep failures without a match",
        "tasks": [
          "Return the failure ID, selected success ID and elapsed minutes for each failure. Use nulls for the two result fields if no success qualifies.",
          "Compare the output IDs with the original failures. Check every matched delay is positive and no failure appears twice."
        ],
        "hint": "A condition on a missing success can accidentally discard the failure. Inspect the unmatched rows after each filtering step.",
        "refs": [
          0,
          2
        ]
      }
    ],
    "explain": "How could ranking successes once per user give a wrong answer for two failures separated by a successful login?",
    "retry": "Add a failure with three candidate successes for its user. Put one in the same minute and two on different devices one minute later. Predict the winning ID and delay before testing.",
    "extra": [
      {
        "title": "SQLite · Join behavior",
        "url": "https://www.sqlite.org/lang_select.html#fromclause"
      }
    ]
  },
  "31": {
    "steps": [
      {
        "title": "Trace a case across shifts",
        "tasks": [
          "Find a case ID that appears in both queues. Draw a column for each shift.",
          "Walk through that ID’s actions in file order. Mark where you expect a rejection."
        ],
        "hint": "A case number can refer to two different active cases. Write the queue name beside each action.",
        "refs": [
          0
        ]
      },
      {
        "title": "Give each queue its own memory",
        "tasks": [
          "Create two instances of your queue class. Check what each contains before any actions.",
          "Open a case in just one instance and inspect both. Make sure the other stays empty."
        ],
        "hint": "Python can share a mutable class attribute across every instance. Look at when the collection gets created.",
        "refs": [
          0
        ],
        "example": {
          "title": "Two sketchbooks",
          "code": "class Sketchbook:\n    def __init__(self):\n        self.pages = []\n\nred = Sketchbook()\nblue = Sketchbook()\nred.pages.append(\"map\")\nprint(red.pages, blue.pages)",
          "out": "['map'] []",
          "why": "Each call to the constructor creates a fresh list. Adding a page to one sketchbook leaves the other untouched."
        },
        "concept": "An instance is one object created from a class. Different instances can use the same methods while keeping separate data."
      },
      {
        "title": "Define what an action can change",
        "tasks": [
          "Decide how the caller will learn whether an open or close succeeded.",
          "Reject a duplicate open or an inactive close without changing the active IDs.",
          "Try closing a case and reopening it on the same shift."
        ],
        "hint": "Check the state immediately after a rejection. A correct final list can hide an earlier mistake.",
        "refs": [
          1
        ]
      },
      {
        "title": "Replay and reconcile",
        "tasks": [
          "Route every action to its queue in the original order.",
          "Display sorted active IDs and rejection counts by queue. Include the total number of rejected actions.",
          "Compare your output with your trace, then create a fresh queue and inspect it."
        ],
        "hint": "Sorting is useful for the final display. Reordering actions before replay can change their meaning.",
        "refs": []
      }
    ],
    "explain": "Which observation would prove that one queue accidentally changed another?",
    "retry": "In a copy, swap the queue on one close action. Predict which active IDs and rejection counts will change before replaying it."
  },
  "32": {
    "steps": [
      {
        "title": "Set up a local test project",
        "tasks": [
          "Copy your queue class and action file into a new scratch Git repository.",
          "Create a separate test module. Check that the test runner can find one named test."
        ],
        "hint": "A passing command that ran zero tests tells you nothing. Read the reported test count.",
        "refs": [
          0,
          1
        ]
      },
      {
        "title": "Specify what must stay true",
        "tasks": [
          "Write an independence test that uses two queues at the same time.",
          "Test a duplicate open, a close for an absent ID and a reopen after closing.",
          "Check the state left behind as well as the outcome of each action."
        ],
        "hint": "Make a fresh starting state for each test. The result should survive a different test order.",
        "refs": [
          0
        ],
        "example": {
          "title": "A check with a useful name",
          "code": "import unittest\n\nclass MenuTest(unittest.TestCase):\n    def test_trim_label(self):\n        self.assertEqual(\"  tea \".strip(), \"tea\")\n\nresult = MenuTest(\"test_trim_label\").run()\nprint(result.testsRun, result.wasSuccessful())",
          "out": "1 True",
          "why": "A named test describes the behavior you expect. The result says how many tests ran and whether they passed."
        }
      },
      {
        "title": "Prove the test catches a defect",
        "tasks": [
          "Run the suite and commit the passing baseline in the scratch repository.",
          "Temporarily change the class so instances share state. Leave the tests untouched.",
          "Rerun the same command and record the first failing assertion."
        ],
        "hint": "A failure during import only shows that the program cannot start. Look for evidence of a change crossing queue boundaries.",
        "refs": [
          1
        ],
        "concept": "A regression is a change that breaks behavior the program used to get right."
      },
      {
        "title": "Repair only the experiment",
        "tasks": [
          "Inspect the Git diff and identify the exact edit responsible for the failure.",
          "Undo that edit alone. Run the suite again and check the final diff for any leftover defect."
        ],
        "hint": "Compare the final test count to the passing baseline. A missing test can make a broken suite look healthy.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "Why could a test using one queue at a time pass even when instances share their state?",
    "retry": "Reverse which queue receives the first action in your independence test. Predict its outcome on the baseline and on the temporary defect."
  },
  "33": {
    "steps": [
      {
        "title": "Describe the command",
        "tasks": [
          "Sketch two invocations, one with the action file alone and one with a queue filter.",
          "Make the path required and the queue name optional. Check that the help text shows both."
        ],
        "hint": "Parsing the command line belongs to running the program. A caller importing the module may have unrelated arguments.",
        "refs": [
          0
        ],
        "example": {
          "title": "A default for a menu option",
          "code": "import argparse\n\nmenu = argparse.ArgumentParser()\nmenu.add_argument(\"--size\", default=\"small\")\nprint(menu.parse_args([]).size)\nprint(menu.parse_args([\"--size\", \"large\"]).size)",
          "out": "small\nlarge",
          "why": "Passing an explicit list lets you try two command lines without restarting the program."
        }
      },
      {
        "title": "Check the module boundary",
        "tasks": [
          "Reuse the queue behavior from exercise 31 without running a report on import.",
          "Test an import from a location without the input file. Confirm it produces no output and opens no data files."
        ],
        "hint": "Look for work that runs as soon as Python reads the top level of the module.",
        "refs": [
          2
        ]
      },
      {
        "title": "Compare the reports",
        "tasks": [
          "Run the command without a filter and verify it includes every queue.",
          "Select one queue and check its active IDs and rejection count against a manual trace.",
          "Check that rejections from the other queue disappear from the filtered count."
        ],
        "hint": "A queue with no active IDs may still have a history of rejected actions.",
        "refs": []
      },
      {
        "title": "Make failures visible to a caller",
        "tasks": [
          "Try an unknown queue, a nonexistent file and a damaged JSON copy separately.",
          "Give each failure a distinct diagnostic on standard error and a nonzero exit code.",
          "Capture standard output separately and verify that failures leave it empty."
        ],
        "hint": "A human can read an error message, but another program usually checks the exit status first.",
        "refs": [
          1,
          3
        ],
        "concept": "Standard output carries the report. Standard error is a separate stream for diagnostics."
      }
    ],
    "explain": "What could go wrong if an error message appeared in the same stream as a successful report?",
    "retry": "Create a valid file with a queue whose final action closes its last case. Predict how its report should differ from a request for an unknown queue.",
    "extra": [
      {
        "title": "Python · Running a module as a script",
        "url": "https://docs.python.org/3/tutorial/modules.html#executing-modules-as-scripts"
      },
      {
        "title": "Python · Exit status",
        "url": "https://docs.python.org/3/library/sys.html#sys.exit"
      }
    ]
  },
  "34": {
    "steps": [
      {
        "title": "Separate the message types",
        "tasks": [
          "Read the feed one line at a time, numbering lines from 1.",
          "Identify the timestamp and message type before inspecting the remaining tokens.",
          "Count messages outside `auth` separately."
        ],
        "hint": "Keep the original line number even when you skip a message. Someone reviewing a rejection will open the original file.",
        "refs": [
          0
        ]
      },
      {
        "title": "Inspect every required field",
        "tasks": [
          "Read the key and value of each token, allowing the keys to arrive in any order.",
          "Require exactly one nonempty `user`, `result` and `ip`. Ignore unrelated keys.",
          "Record each rejected auth line number once, even if it contains several errors."
        ],
        "hint": "A dictionary can silently overwrite an earlier value. Decide how to notice repeated names before that happens.",
        "refs": [
          0
        ],
        "example": {
          "title": "A label with two equals signs",
          "code": "label = \"recipe=mix=A\"\nprint(label.split(\"=\", 1))\nprint(\"recipe=\".split(\"=\", 1))",
          "out": "['recipe', 'mix=A']\n['recipe', '']",
          "why": "The second argument limits how many splits happen. An empty value still has a position in the result."
        },
        "concept": "A line can have the expected number of tokens and still be missing a required key."
      },
      {
        "title": "Export and count",
        "tasks": [
          "Write one JSON object per accepted line containing only `time`, `user`, `result` and `ip`.",
          "Report the rejected auth line numbers and the skipped message count outside the JSON stream.",
          "Check that accepted, rejected and skipped counts together cover the input."
        ],
        "hint": "Read each output line as its own JSON document. An array around the entire file changes the format.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "How could changing the order of two duplicate keys change the output of a careless parser?",
    "retry": "Copy a valid auth line and repeat one required token with the exact same value. Predict its classification and where its line number will appear."
  },
  "35": {
    "steps": [
      {
        "title": "Draw the expected schedule",
        "tasks": [
          "List both sources and the six five-minute marks from 0 through 25.",
          "Build a pandas table covering all 12 expected pairs, even where the CSV is silent."
        ],
        "hint": "The CSV records what arrived. Your expected schedule tells you what should have arrived.",
        "refs": [
          0
        ],
        "example": {
          "title": "A missing day in the shop ledger",
          "code": "import pandas as pd\n\nsales = pd.Series([0, 8], index=[\"Mon\", \"Wed\"])\nweek = sales.reindex([\"Mon\", \"Tue\", \"Wed\"])\nprint(week.isna().tolist())",
          "out": "[False, True, False]",
          "why": "The entry for Monday records zero sales. Tuesday has no observation at all."
        },
        "concept": "Reindexing lines up observed records with an expected set of labels. Gaps remain visible."
      },
      {
        "title": "Preserve missing observations",
        "tasks": [
          "Check which expected pairs have no corresponding row and label those `missing`.",
          "Label an observed row with zero events `quiet`. Leave the percentage undefined in both cases."
        ],
        "hint": "Filling every blank with zero would make two very different situations look identical.",
        "refs": [
          1
        ]
      },
      {
        "title": "Assess the measured rows",
        "tasks": [
          "For each positive event count, compute the percentage missing a user.",
          "Label a rate above 10% `degraded` and the remaining measured rates `healthy`.",
          "Display the full table and verify the exact 10% boundary."
        ],
        "hint": "Compare the original rate before rounding for display. Very close percentages can print alike.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "Why might a quiet interval be good evidence of a working collector when a missing interval is not?",
    "retry": "Replace one observed zero with an absent row in a copy. Predict which labels change and whether the table should shrink."
  },
  "36": {
    "steps": [
      {
        "title": "Read the rule vocabulary",
        "tasks": [
          "Identify the roles of `schema`, `rules` and `events` in the file.",
          "Pick a rule and restate its conditions in plain language. Every condition must hold for one event."
        ],
        "hint": "An event can carry extra information for review. Only fields declared in the schema can appear in a rule.",
        "refs": [
          0
        ],
        "concept": "A schema describes what the source permits. A sample shows only what it happened to record."
      },
      {
        "title": "Check names before values",
        "tasks": [
          "Inspect all field names in a rule. Assign `invalid_field` if any name is outside the schema.",
          "For a rule with known names, verify both the type and value of every condition. Mark an unsupported choice `invalid_value`."
        ],
        "hint": "Python can consider differently typed values equal. Try the example before trusting a membership check.",
        "refs": [
          1
        ],
        "example": {
          "title": "A checkbox and a quantity",
          "code": "checked = True\nquantity = 1\nprint(checked == quantity)\nprint(type(checked).__name__, type(quantity).__name__)",
          "out": "True\nbool int",
          "why": "A ticked checkbox and one item compare equal even though they represent different kinds of data."
        }
      },
      {
        "title": "Replay the valid rules",
        "tasks": [
          "Collect matching event IDs for each valid rule. Compare one event by hand against every condition.",
          "Report `valid_hits` or `valid_no_hits` with the ID list. Keep invalid rules in the report with their rejection reason.",
          "Make sure every rule has exactly one result."
        ],
        "hint": "A sample may contain no example of a legal combination. The schema and the sample answer different questions.",
        "refs": [
          0
        ]
      }
    ],
    "explain": "What evidence separates an impossible condition from a legal rule that saw no matching events?",
    "retry": "Make a copy of a rule with both an unknown field and an illegal value on a known field. Reverse their order and predict the two reports."
  },
  "37": {
    "steps": [
      {
        "title": "Keep the labels out of the rules",
        "tasks": [
          "Record every event ID in the sample. Replay C and D on that same set of events.",
          "Save each rule’s alert decisions before inspecting the `incident` labels."
        ],
        "hint": "Ask whether the rule could run at the moment an event arrived, before anyone had investigated it.",
        "refs": []
      },
      {
        "title": "Account for every decision",
        "tasks": [
          "Compare each alert decision to the investigation label for that event.",
          "Tally true positives, false positives and false negatives once per event per rule.",
          "Check that each rule accounts for the same total number of confirmed incidents."
        ],
        "hint": "Look at events neither rule alerted on. Their labels still matter to the review.",
        "refs": [
          0
        ],
        "example": {
          "title": "Count survey choices",
          "code": "from collections import Counter\n\nvotes = Counter([\"tea\", \"juice\", \"tea\"])\nprint(votes[\"tea\"], votes[\"water\"])",
          "out": "2 0",
          "why": "A missing choice has a count of zero. You can display the same categories across surveys even if some choices never appear."
        },
        "concept": "A true positive is a confirmed incident that triggered an alert. A false positive is a false alarm. A false negative is an incident the rule missed."
      },
      {
        "title": "Compare the right denominators",
        "tasks": [
          "Measure precision among the alerts and recall among the confirmed incidents.",
          "Show both rates for each rule. Display unavailable when the relevant group is empty."
        ],
        "hint": "Name the group that represents 100% before dividing. A zero numerator and a zero denominator carry different meanings.",
        "refs": [
          1
        ],
        "example": {
          "title": "Display a fraction",
          "code": "filled = 7\nseats = 12\nprint(format(filled / seats, \".1%\"))",
          "out": "58.3%",
          "why": "Percentage formatting scales the fraction for display. Keep the original numbers for later calculations."
        }
      },
      {
        "title": "Make a release recommendation",
        "tasks": [
          "List the confirmed event IDs covered by C that D would lose.",
          "Recommend whether to ship D. Quote the change in alert volume and the evidence for lost coverage.",
          "Explain how the size of this sample limits your conclusion."
        ],
        "hint": "Two versions can have similar totals yet alert on different events. Keep the IDs available for review.",
        "refs": []
      }
    ],
    "explain": "How can a rule improve precision and still leave more incidents undetected?",
    "retry": "On a copy, remove every confirmed event. Predict which rates will become unavailable, then compare both reports."
  },
  "38": {
    "steps": [
      {
        "title": "Translate the policy into examples",
        "tasks": [
          "Write the release policy in one sentence without looking at C or D.",
          "Create named samples for an admin grant, an approved admin grant, a revocation and a reader grant.",
          "Record the expected decision for each from the policy alone."
        ],
        "hint": "Keep the two admin grants alike apart from approval. Changing several fields at once makes a failure harder to interpret.",
        "refs": [
          0
        ],
        "concept": "A policy test compares a rule’s behavior with an expectation set independently of the rule."
      },
      {
        "title": "Make the test repeatable",
        "tasks": [
          "Build a local test suite that reports the sample name when an expectation fails.",
          "Run it against C with one noninteractive command. Check the test count and exit status.",
          "Commit the passing baseline in a scratch repository."
        ],
        "hint": "Write down the exact command. A reviewer should be able to rerun it without entering answers or connecting to a service.",
        "refs": [
          0
        ],
        "example": {
          "title": "What a failed check returns",
          "code": "import subprocess\nimport sys\n\nrun = subprocess.run([sys.executable, \"-c\", \"raise SystemExit(3)\"])\nprint(run.returncode)",
          "out": "3",
          "why": "The child process communicates failure through its exit status. A caller can read that status even if the child printed nothing."
        }
      },
      {
        "title": "Review the proposed change",
        "tasks": [
          "Switch to D without changing the samples or their expected outcomes.",
          "Run the same command. Capture the failing sample names and confirm a failure returns a nonzero status.",
          "Show a short Git diff with the changed rule and a review note covering both runs and your release decision."
        ],
        "hint": "Compare the test files with the baseline too. A changed expectation can hide the very behavior you wanted to catch.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "Why would a passing suite be weak evidence if the candidate rule also generated its expected answers?",
    "retry": "Add an admin grant that differs from an existing sample only in its `managed` flag. Predict the policy decision and compare both versions."
  },
  "39": {
    "steps": [
      {
        "title": "Anchor the alert to one session",
        "tasks": [
          "Read the event ID and review time from `alert`.",
          "Find that ID in `activity` and identify its session. Locate the matching start in `sessions`.",
          "Check that each session has only one start before combining tables."
        ],
        "hint": "The alert points at an activity ID. That ID and the session ID belong to different tables.",
        "refs": [
          0
        ]
      },
      {
        "title": "Separate unmatched evidence",
        "tasks": [
          "Use pandas to check all activity records against the session starts.",
          "List activity IDs with no matching start separately. Keep the original IDs for matched rows too."
        ],
        "hint": "Checking only the alerted session first can hide orphan records elsewhere in the feed.",
        "refs": [
          0
        ],
        "example": {
          "title": "Which tickets lack a show?",
          "code": "import pandas as pd\n\ntickets = pd.DataFrame({\"show\": [\"Jazz\", \"Folk\"]})\nshows = pd.DataFrame({\"show\": [\"Folk\"]})\ncheck = tickets.merge(shows, how=\"left\", indicator=True)\nprint(check[\"_merge\"].tolist())",
          "out": "['left_only', 'both']",
          "why": "The indicator tells you whether each ticket found a show. It keeps evidence of a missing match visible."
        },
        "concept": "An orphan activity names a session that has no start record in the supplied data."
      },
      {
        "title": "Construct the review timeline",
        "tasks": [
          "Combine the selected session start, application activity and permission changes through `as_of`, inclusive.",
          "Sort the combined rows by time and then by record ID.",
          "Verify that every entry belongs to this session even when another account shares its address."
        ],
        "hint": "The review time can be later than the export. Check both sides of that cutoff.",
        "refs": [
          1
        ]
      },
      {
        "title": "Write the handoff",
        "tasks": [
          "In 100 words or fewer, describe the observed sequence and cite the record IDs behind each claim.",
          "State one uncertainty about intent and give the next analyst one concrete check."
        ],
        "hint": "Read the handoff as a colleague who has only your timeline. Can they verify each claim without guessing?",
        "refs": []
      }
    ],
    "explain": "Why could a timeline assembled from everyone using the same IP misrepresent this export?",
    "retry": "Move the review time to the export minute in a copy. Predict which rows should disappear and whether the export itself remains visible."
  },
  "40": {
    "steps": [
      {
        "title": "Defend the input boundary",
        "tasks": [
          "Load only `findings` into pandas. Preserve each original `row` number.",
          "Trim and lowercase each host. Check for a real, nonblank name and a nonempty list of issues.",
          "Accept numeric scores and numeric strings from 0 through 10. Track rejected source rows before expanding any lists."
        ],
        "hint": "A missing host can look like a real name after a careless conversion to text. Check actual missing values as well as whitespace.",
        "refs": [
          2
        ]
      },
      {
        "title": "Choose the unit you are counting",
        "tasks": [
          "Expand each accepted list so each issue can be reviewed against its host.",
          "Keep the highest score for each host and issue pair.",
          "Check that a repeated finding cannot inflate the number of distinct issues."
        ],
        "hint": "The same issue can affect multiple hosts. Decide where the host name matters to identity.",
        "refs": [
          1
        ],
        "example": {
          "title": "Unpack a reading list",
          "code": "import pandas as pd\n\nshelf = pd.DataFrame({\"room\": [\"east\"], \"titles\": [[\"Sky\", \"Sea\"]]})\nbooks = shelf.explode(\"titles\")\nprint(books[\"room\"].tolist())\nprint(books[\"titles\"].tolist())",
          "out": "['east', 'east']\n['Sky', 'Sea']",
          "why": "Each title gets a row. The room label stays attached to both books."
        },
        "concept": "Expanding a list changes what each row represents. After expansion, an observation can span several rows."
      },
      {
        "title": "Build the CSV",
        "tasks": [
          "Count distinct issues per host and how many qualify as critical with a score of 9 or higher.",
          "Rank by critical count descending, then issue count descending, then host ascending.",
          "Export just the host and those two counts. Reopen the CSV and verify the column count."
        ],
        "hint": "A host with zero critical issues still belongs in the summary. Check whether any hosts vanished during aggregation.",
        "refs": [
          0
        ]
      },
      {
        "title": "Brief the lead",
        "tasks": [
          "Print the number of unique issue IDs across all accepted findings and the rejected source row numbers.",
          "Name the first host you would review and explain its rank.",
          "Describe how more repeated observations and more distinct host and issue pairs affect runtime and memory."
        ],
        "hint": "Use a pair of hosts that share an issue to check your global count.",
        "refs": []
      }
    ],
    "explain": "Why might adding up the per-host issue counts overstate the number of unique issues?",
    "retry": "Add another observation of an existing issue with a lower score. Change only the capitalization of the host name. Predict which report fields should stay unchanged.",
    "extra": [
      {
        "title": "pandas · Numeric conversion",
        "url": "https://pandas.pydata.org/docs/reference/api/pandas.to_numeric.html"
      }
    ]
  },
  "41": {
    "steps": [
      {
        "title": "Rebuild the clock",
        "tasks": [
          "Read the shift CSV and list the accounts that need a result.",
          "Compare timestamps on the same UTC clock and put the events in chronological order.",
          "Mark the failures. Successes should neither count toward a burst nor clear it."
        ],
        "hint": "Ordering the original strings can be misleading when their offsets differ.",
        "refs": [
          0
        ],
        "example": {
          "title": "Compare two departure boards",
          "code": "from datetime import datetime\n\na = datetime.fromisoformat(\"2026-03-04T12:30:00+02:00\")\nb = datetime.fromisoformat(\"2026-03-04T10:30:00+00:00\")\nprint(a == b)",
          "out": "True",
          "why": "The clocks show different local times but identify the same instant."
        }
      },
      {
        "title": "Follow one moving window",
        "tasks": [
          "Trace the failures for one account on paper. At each failure, mark the previous failures still less than 180 seconds old.",
          "Find the earliest failure to reach four inside the window for each account.",
          "Keep its event ID and time, or record no alert."
        ],
        "hint": "Use the failure being evaluated as your reference. A failure exactly 180 seconds older is outside the window.",
        "refs": [
          1
        ],
        "concept": "A rolling window moves with each event. A fixed bin stays anchored to the clock."
      },
      {
        "title": "Repeat on fixed UTC intervals",
        "tasks": [
          "Draw three-minute bins from UTC midnight. Include the start of each bin and exclude the end.",
          "Find the first failure reaching four in a single bin per user. Preserve users that never qualify."
        ],
        "hint": "An event on a dividing line belongs to only one bin. Check that no event disappears or counts twice.",
        "refs": [
          0
        ]
      },
      {
        "title": "Explain the disagreement",
        "tasks": [
          "Print each account with its first trigger ID and time under each method, using an explicit no-alert result where needed.",
          "Trace any disagreement back to the exact failures involved.",
          "Describe the cost of ordering the data separately from the cost of scanning it."
        ],
        "hint": "A bin start describes a reporting interval. The event that crosses the threshold has its own timestamp.",
        "refs": []
      }
    ],
    "explain": "How can four failures fit in three minutes while no fixed three-minute bin contains all four?",
    "retry": "Try four failures at seconds 0, 60, 120 and 180 after UTC midnight. Move the last one to second 179 and predict the effect on each method."
  },
  "42": {
    "steps": [
      {
        "title": "Follow one address offline",
        "tasks": [
          "Compare the `ips` list with the `responses` map and locate a repeated address.",
          "Validate each address before consuming a reply. Keep an output position even for invalid input.",
          "Use the simulated replies in the supplied order without making network requests."
        ],
        "hint": "Treat the reply list as a recording. Returning to the first reply on every attempt would replay the same failure forever.",
        "refs": [
          0,
          2
        ],
        "example": {
          "title": "Replay a station display",
          "code": "from unittest.mock import Mock\n\ndisplay = Mock(side_effect=[\"delayed\", \"boarding\"])\nprint(display())\nprint(display())\nprint(display.call_count)",
          "out": "delayed\nboarding\n2",
          "why": "Each call advances the recorded sequence. The mock also counts how often it was consulted."
        }
      },
      {
        "title": "Set a retry budget",
        "tasks": [
          "Allow one retry after a timeout or a 5xx status. Track each attempt you actually make.",
          "Distinguish an exhausted timeout from an HTTP error. Only a 200 response can supply usable fields."
        ],
        "hint": "Think through the case where the second reply is also a failure. There is still only one output row for this input.",
        "refs": [
          1
        ],
        "concept": "A retry spends another call on an existing request. A cached answer reuses a previous success."
      },
      {
        "title": "Validate a successful reply",
        "tasks": [
          "Distinguish broken JSON from valid JSON with the wrong shape or fields.",
          "Require a nonblank region and an integer score from 0 through 10. Reject Booleans.",
          "Cache only validated successes. Check what happens on the next appearance of that address."
        ],
        "hint": "A score of zero is valid. Try distinguishing the number zero from `False` and an absent field.",
        "refs": [
          3
        ]
      },
      {
        "title": "Reconcile results and attempts",
        "tasks": [
          "Print aligned columns for IP, region, score and outcome in the original input order. Show a dash for unavailable fields.",
          "Report the number of successful output rows and the number of simulated calls.",
          "Explain the extra delay a retry could introduce and the risk of using an old cached answer."
        ],
        "hint": "A repeated successful address can add to the output total without consuming a reply.",
        "refs": []
      }
    ],
    "explain": "How can a run have more successful rows than calls, or more calls than rows?",
    "retry": "Repeat a successful address twice and an invalid token once in a copy. Predict the change in row, success and call counts before testing.",
    "extra": [
      {
        "title": "Python · Address validation",
        "url": "https://docs.python.org/3/library/ipaddress.html#ipaddress.ip_address"
      },
      {
        "title": "Python · Decode a JSON string",
        "url": "https://docs.python.org/3/library/json.html#json.loads"
      }
    ]
  },
  "43": {
    "steps": [
      {
        "title": "Decide what one row means",
        "tasks": [
          "Load `identity` and `cloud` as separate pandas tables.",
          "Count the cloud actions and note their IDs before joining.",
          "Identify which minute and ID describe the sign-in and which describe the action."
        ],
        "hint": "The two tables use some identical column names for different facts. Name them clearly before interpreting a result.",
        "refs": [
          1
        ]
      },
      {
        "title": "Check the sign-in side",
        "tasks": [
          "Verify that each identity session ID appears only once. Reject duplicate IDs before joining.",
          "Find two sign-ins using a shared IP and check what distinguishes their sessions."
        ],
        "hint": "Multiple actions can legitimately refer to one sign-in. The uniqueness check belongs on the side that identifies the session.",
        "refs": [
          0,
          2
        ],
        "example": {
          "title": "Flag repeated ticket numbers",
          "code": "import pandas as pd\n\ntickets = pd.Series([\"R7\", \"C1\", \"R7\"])\nprint(tickets.duplicated(keep=False).tolist())",
          "out": "[True, False, True]",
          "why": "With this setting pandas marks every occurrence of a repeated number, including the first one."
        },
        "concept": "Many actions can refer to one sign-in. A second sign-in for the same session can multiply the rows in a join."
      },
      {
        "title": "Match and measure",
        "tasks": [
          "Match each cloud action on session alone, keeping even those with no sign-in.",
          "Report the cloud ID, user, device, elapsed minutes since sign-in and an unmatched flag.",
          "Leave unconfirmed details missing and compare the resulting cloud IDs with the original list."
        ],
        "hint": "An elapsed time of zero is a measurement. It should be distinguishable from an action with no known start.",
        "refs": [
          0
        ]
      }
    ],
    "explain": "Why is an unchanged row count alone insufficient evidence that every original action survived exactly once?",
    "retry": "Copy one identity row and change its device without changing its session ID. Predict where your program should stop and what evidence it should show.",
    "extra": [
      {
        "title": "pandas · Detect repeated values",
        "url": "https://pandas.pydata.org/docs/reference/api/pandas.Series.duplicated.html"
      }
    ]
  },
  "44": {
    "steps": [
      {
        "title": "Identify a process precisely",
        "tasks": [
          "Inspect `endpoint`. Distinguish the event ID, process ID and parent process ID on a single row.",
          "Accept a device and PID as inputs. Begin with PID 12 on `d2`.",
          "Check that a repeated PID on another device cannot replace the selected process."
        ],
        "hint": "A number can be unique within a device and still appear elsewhere. Think about which fields must travel together.",
        "refs": [
          0
        ],
        "example": {
          "title": "Edition numbers across series",
          "code": "covers = {(\"plants\", 2): \"fern\", (\"birds\", 2): \"owl\"}\nprint(covers[\"plants\", 2])\nprint(covers[\"birds\", 2])",
          "out": "fern\nowl",
          "why": "A tuple can act as one dictionary key. Two series can share an edition number without sharing a cover."
        }
      },
      {
        "title": "Follow the ancestry",
        "tasks": [
          "Trace one parent relationship by hand, staying on the same device.",
          "Tell apart an explicit null parent, a referenced process absent from the capture and a repeat on the current path.",
          "Make sure a loop stops even if it involves several processes."
        ],
        "hint": "A parent encountered in a previous investigation might be valid in this one. Decide how long the history of this walk should last.",
        "refs": [
          1
        ],
        "concept": "A parent link points one generation back. A cycle sends you back to a process you have already visited."
      },
      {
        "title": "Return a defensible chain",
        "tasks": [
          "For a complete walk, return `complete` and the event IDs in root-to-selected order.",
          "For a missing process or loop, return `missing` or `cycle` with no partial chain.",
          "Shuffle the input rows and compare the status and event ID order."
        ],
        "hint": "The order in which you discover the processes may differ from the order a reader expects.",
        "refs": []
      }
    ],
    "explain": "How is an explicit root different from a parent record that is missing from the capture?",
    "retry": "Pick the same PID on two different devices. Remove a parent on just one device in a copy and predict which results will change."
  },
  "45": {
    "steps": [
      {
        "title": "Keep each action identifiable",
        "tasks": [
          "Record the cloud event IDs in input order. Plan one result for each.",
          "Use only session evidence to identify the device. Report `no_session` if the sign-in is absent."
        ],
        "hint": "A shared address can make a guessed device look plausible. Record what proves the connection before looking for a process.",
        "refs": [
          1
        ]
      },
      {
        "title": "Test the device and process together",
        "tasks": [
          "For actions with a session, check whether the referenced PID exists on the associated device.",
          "Report `no_process` when that pairing is absent. Keep the original cloud ID in the report."
        ],
        "hint": "A PID found only on a different device is a useful counterexample for your matching logic.",
        "refs": [
          1
        ]
      },
      {
        "title": "Check whether the timing is possible",
        "tasks": [
          "Compare the process start minute with the action minute on the same shift clock.",
          "Distinguish `too_early` from `linked`. A process can participate in an action during its start minute.",
          "Include the endpoint event ID only for a confirmed link."
        ],
        "hint": "Before comparing, label the two times by what happened. A reversed comparison can make an impossible timeline appear valid.",
        "refs": [
          0
        ],
        "example": {
          "title": "A bus leaves at the bell",
          "code": "bell = 420\nfor departure in [419, 420, 421]:\n    print(departure - bell)",
          "out": "-1\n0\n1",
          "why": "A signed difference distinguishes before, simultaneous and after. Both readings must share the same origin and unit."
        },
        "concept": "A process ID tells you which process might be involved. The start time tells you whether it existed yet."
      },
      {
        "title": "Audit the finished report",
        "tasks": [
          "Check that every cloud ID has one of the four statuses and appears in the original order.",
          "Inspect one row with a failed link. Verify that you did not attach an endpoint ID or guess a missing fact."
        ],
        "hint": "Compare the sequence of cloud IDs. A duplicated result can hide an omitted action even if the row count looks right.",
        "refs": []
      }
    ],
    "explain": "What evidence could make a device and PID match insufficient to link an action to a process?",
    "retry": "Add an action with an unknown session and a PID missing from every device. Predict which status takes precedence, then test it."
  },
  "46": {
    "steps": [
      {
        "title": "Read a job record",
        "tasks": [
          "Open the CSV in pandas. Pick a job ID and describe the difference between one CSV row and its `rows` value.",
          "Check that `day` and `rows` are numeric. Inspect the values in `job` before filtering."
        ],
        "hint": "Try counting the jobs in a two-line sample by hand. Would doubling the size of one export change that count?",
        "refs": [
          1
        ]
      },
      {
        "title": "Choose the history",
        "tasks": [
          "Keep manual jobs from days 1 through 3. Make a separate list of the users in this selection.",
          "Pick one user and write down the sizes and device IDs for just their eligible jobs."
        ],
        "hint": "A scheduled job can share a username with a manual one. Check the type on each job.",
        "refs": [
          1
        ],
        "concept": "The baseline is a picture of ordinary activity before the day you plan to investigate."
      },
      {
        "title": "Measure typical use",
        "tasks": [
          "For your chosen user, predict the job count, median job size and number of distinct devices.",
          "Calculate all three measures per user in pandas. Check your prediction against the corresponding row."
        ],
        "hint": "Repeated jobs on one device count separately when measuring volume. Check what each statistic is actually counting.",
        "refs": [
          0,
          2
        ],
        "example": {
          "title": "What a large order does to an average",
          "code": "import pandas as pd\n\nsizes = pd.Series([2, 3, 4, 91])\nprint(sizes.mean(), sizes.median())",
          "out": "25.0 3.5",
          "why": "The median uses the two middle readings when the sample size is even. The large order moves the mean much further."
        }
      },
      {
        "title": "Qualify the report",
        "tasks": [
          "Report one row for each user on your history list. Keep all three measurements even when history is thin.",
          "Label fewer than three manual jobs as `insufficient history`. Check how the label behaves at exactly three."
        ],
        "hint": "A small sample can have a median even when you would hesitate to use it as a baseline.",
        "refs": []
      }
    ],
    "explain": "Why could a report that counts jobs correctly still overstate a user’s typical export size?",
    "retry": "In a copy, add a huge scheduled job for a user with manual history. Predict which cells in your report should change, then compare the two reports.",
    "extra": [
      {
        "title": "pandas · Count distinct values",
        "url": "https://pandas.pydata.org/docs/reference/api/pandas.api.typing.SeriesGroupBy.nunique.html"
      }
    ]
  },
  "47": {
    "steps": [
      {
        "title": "Freeze the baseline",
        "tasks": [
          "Separate manual jobs from days 1–3 and day 4. Check that no job ID belongs to both groups.",
          "Rebuild each user’s job count and median from the history. Keep the identities of the devices they used."
        ],
        "hint": "The count of distinct devices from exercise 46 cannot tell you which devices were seen.",
        "refs": [
          1
        ],
        "concept": "An evaluation period is data you reserve for testing a rule against earlier observations."
      },
      {
        "title": "Decide what counts as new",
        "tasks": [
          "Pick a day 4 device. Check its history for that user, even if another account used it before.",
          "Identify users with fewer than three historical jobs, including people absent from the history."
        ],
        "hint": "What does it mean for a device to be familiar to one person but unfamiliar to another?",
        "refs": [
          0
        ],
        "example": {
          "title": "A seat on a particular train",
          "code": "tickets = {(\"north\", \"4B\"), (\"south\", \"2A\")}\nprint((\"north\", \"4B\") in tickets)\nprint((\"south\", \"4B\") in tickets)",
          "out": "True\nFalse",
          "why": "A pair is a single set member. The seat number alone does not identify the ticket."
        }
      },
      {
        "title": "Test the review rule",
        "tasks": [
          "For a user with enough history, predict the result of a job at exactly four times the median and another just above it.",
          "Apply the review rule to each manual day 4 job. It requires both a new user-device pair and volume strictly above four times that user’s median."
        ],
        "hint": "A very large job can still come from a familiar device. Vary one condition at a time.",
        "refs": []
      },
      {
        "title": "Account for every job",
        "tasks": [
          "Return one event ID and one status per manual day 4 job. Use `review`, `insufficient_history` or `normal`.",
          "For each review, include the observed row count and that user’s historical median. Compare the output IDs with the evaluation IDs."
        ],
        "hint": "Check the job IDs as well as the total. A missing row and an extra row can cancel out.",
        "refs": []
      }
    ],
    "explain": "Why could updating the known devices after each day 4 job change the result when the file is shuffled?",
    "retry": "Copy a qualifying job under a new ID on the same day. Predict the status of both jobs before rerunning the hunt."
  },
  "48": {
    "steps": [
      {
        "title": "Prepare comparable inputs",
        "tasks": [
          "Use the same file for exercises 46, 47 and 48. Keep the baseline and the Python decisions from those runs.",
          "Load jobs and the per-user baseline into SQLite. Check that account and device IDs are text and volumes are numeric.",
          "Record the IDs of manual day 4 jobs before joining any tables."
        ],
        "hint": "Two generated files can have the same name and different contents. Check a few IDs before comparing results.",
        "refs": [
          1
        ]
      },
      {
        "title": "Check how many rows survive",
        "tasks": [
          "Using read-only SQL, inspect how a job with no matching user history appears in the result.",
          "Check the number of output rows per job when a device appeared several times in history."
        ],
        "hint": "A unique event ID in the input can appear more than once after a join.",
        "refs": [
          0
        ],
        "example": {
          "title": "Two classes in one room",
          "code": "import sqlite3\n\ndb = sqlite3.connect(\":memory:\")\nquery = \"\"\"\nWITH rooms(id) AS (VALUES (7)),\n     classes(room) AS (VALUES (7), (7))\nSELECT rooms.id FROM rooms\nJOIN classes ON rooms.id = classes.room\n\"\"\"\nprint(db.execute(query).fetchall())\ndb.close()",
          "out": "[(7,), (7,)]",
          "why": "One room appears twice because two classes match it. Decide what one output row should represent before choosing how to join."
        },
        "concept": "A join returns a row for every matching combination. Decide whether a historical record is evidence or a new job to count."
      },
      {
        "title": "Recreate the decision in SQL",
        "tasks": [
          "Apply the history requirement, per-user device check and volume boundary from exercise 47 in a read-only query.",
          "Return one ID and status per eligible job. Check unknown users and exact-threshold jobs explicitly."
        ],
        "hint": "Comparisons with a missing SQL value can produce `NULL`. Trace where that case goes in your decision.",
        "refs": [
          0
        ]
      },
      {
        "title": "Explain disagreements",
        "tasks": [
          "Compare by event ID. Report IDs missing from SQL, IDs found only in SQL and IDs whose statuses differ.",
          "Show both decisions for conflicts. Verify that both implementations saw the same set of eligible jobs."
        ],
        "hint": "Check for repeated IDs before storing results by ID. Otherwise a later row can hide the earlier one.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "How could two reports have equal counts for every status and still disagree about who needs review?",
    "retry": "Change only the SQL comparison to include equality. Predict the IDs that will move and verify your comparison flags those conflicts."
  },
  "49": {
    "steps": [
      {
        "title": "Define a release",
        "tasks": [
          "Inspect `rules` and mark which fields identify a release. Separate a new version of an existing rule from a repeated release.",
          "Check every entry, including disabled ones. Decide how you will identify a row in the report if its ID is missing."
        ],
        "hint": "A file can parse as JSON while still violating the release requirements.",
        "refs": [],
        "concept": "A release is a specific version of a rule. Its ID alone can span many releases."
      },
      {
        "title": "Validate one field at a time",
        "tasks": [
          "Check the ID and owner for nonblank text. Accept only `export` and `view` as event names.",
          "Require a Boolean for `enabled`. Check that `version` and `min_rows` are positive integers and exclude Booleans.",
          "Collect every failed field on a release, even when the first field is invalid."
        ],
        "hint": "Check what Python considers an integer before trusting a type check.",
        "refs": [
          0
        ],
        "example": {
          "title": "A switch and a ticket count",
          "code": "for value in [True, 1, \"1\"]:\n    print(type(value).__name__, isinstance(value, int))",
          "out": "bool True\nint True\nstr False",
          "why": "Python treats bool as a subclass of int. A form that asks for a ticket count has a narrower contract."
        }
      },
      {
        "title": "Check the entire bundle",
        "tasks": [
          "Look for repeated ID and version pairs across releases. Keep other versions of the same ID eligible.",
          "Print each invalid release and the fields that failed. Include enough location information to distinguish repeated entries."
        ],
        "hint": "A report keyed solely by rule ID can lose errors from a second version.",
        "refs": []
      },
      {
        "title": "Test the command",
        "tasks": [
          "Run the check against the supplied file and inspect its exit status.",
          "Repair a copy and rerun. Confirm the passing copy returns zero and a failing copy returns a nonzero status."
        ],
        "hint": "A message on the screen tells a person what happened. A calling process needs an exit status too.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "How would a disabled release with multiple field errors appear in your report?",
    "retry": "Give two copies of one release different owners but keep their ID and version identical. Predict whether the file passes, then run your check."
  },
  "50": {
    "steps": [
      {
        "title": "Isolate the comparison",
        "tasks": [
          "Locate both `bulk` rules by ID and version. Record which one is the baseline and which is the candidate.",
          "Identify the event fields a rule may use. Keep `confirmed` out of both evaluations."
        ],
        "hint": "File order can change. A version number carries information an array position does not.",
        "refs": [],
        "concept": "Replaying a rule means evaluating it on recorded events without sending live alerts."
      },
      {
        "title": "Run both versions",
        "tasks": [
          "Evaluate each version on the same unmodified events. Check whether the rule is enabled, the event matches and its volume reaches the minimum.",
          "Capture the event IDs that alert under each version. Inspect an event at the exact minimum and a high-volume event of the wrong type."
        ],
        "hint": "An event can satisfy the volume condition and still be irrelevant to a rule.",
        "refs": [
          1
        ]
      },
      {
        "title": "Describe what changed",
        "tasks": [
          "From the candidate’s perspective, report IDs gained, lost and still alerting.",
          "Check that each group is distinct and that you can account for every ID that alerted under either version."
        ],
        "hint": "An event ignored by both rules was never an alert. Decide whether it belongs in any alert group.",
        "refs": [
          0
        ],
        "example": {
          "title": "Who left the team?",
          "code": "autumn = {\"Kai\", \"Jules\"}\nspring = {\"Kai\", \"Iman\"}\nprint(sorted(autumn - spring))\nprint(sorted(spring - autumn))",
          "out": "['Jules']\n['Iman']",
          "why": "The order of the two sets determines whether you see departures or arrivals."
        }
      },
      {
        "title": "Review the losses",
        "tasks": [
          "Now consult `confirmed` for each lost ID. Report lost confirmed events separately from lost benign events.",
          "Check that the two loss lists account for every lost alert exactly once."
        ],
        "hint": "A smaller alert queue says nothing by itself about the importance of the lost events.",
        "refs": []
      }
    ],
    "explain": "Why would using `confirmed` during matching make the comparison misleading?",
    "retry": "Flip the review label on a lost event in a copy. Predict which parts of the report should change, then compare the two runs."
  },
  "51": {
    "steps": [
      {
        "title": "Define one offline command",
        "tasks": [
          "Create a local scratch Git repository with the test inputs, a short run instruction and your command. Use synthetic files only.",
          "Limit this check to the two `bulk` releases and their events. Identify the candidate by version, independent of its location in the file."
        ],
        "hint": "A clean checkout should have everything the test needs without network access, credentials or paths from your laptop.",
        "refs": [
          1
        ],
        "concept": "A release gate is a check that can stop a proposed change when tests fail."
      },
      {
        "title": "Separate invalid input from lost coverage",
        "tasks": [
          "Validate the candidate before comparing results. Decide how the report will identify a malformed candidate.",
          "For valid input, compare confirmed coverage with version 1. Report the candidate version and the specific lost confirmed event IDs."
        ],
        "hint": "A failure to evaluate the input gives you no evidence that coverage improved or declined.",
        "refs": []
      },
      {
        "title": "Exercise each exit status",
        "tasks": [
          "Test a passing candidate, a loss of confirmed coverage and a malformed threshold. Check the printed explanation as well as the return code.",
          "Verify the contract of `0` for pass, `1` for regression and `2` for invalid input. A new alert cannot compensate for a lost confirmed ID."
        ],
        "hint": "A test on the total number of alerts can pass even when a different set of IDs matched.",
        "refs": [
          0,
          2
        ],
        "example": {
          "title": "Reading a command result",
          "code": "import subprocess\nimport sys\n\nrun = subprocess.run([\n    sys.executable, \"-c\", \"raise SystemExit(7)\"\n])\nprint(run.returncode)",
          "out": "7",
          "why": "The child Python process ends with a chosen status. The parent can examine it even when there is no printed message."
        }
      },
      {
        "title": "Prepare the review",
        "tasks": [
          "Record a baseline commit and inspect the Git diff for the proposed change. Include the diff and a short note explaining the decision.",
          "Repeat the tests in a clean local checkout of your proposed revision. Check for dependencies on files left behind in the first directory."
        ],
        "hint": "An untracked test file can make a local run look complete while being absent from the revision under review.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "Why does the reviewer need the lost IDs as well as the exit status?",
    "retry": "Change an unrelated rule in a copy while leaving both bulk releases and all events intact. Predict the effect on the command and rerun it.",
    "extra": [
      {
        "title": "Python · Run a subprocess",
        "url": "https://docs.python.org/3/library/subprocess.html#subprocess.run"
      }
    ]
  },
  "52": {
    "steps": [
      {
        "title": "Inspect the timeline",
        "tasks": [
          "Load the CSV and check the type of each milestone column. Compare a recorded zero with a blank.",
          "Check the known times in milestone order, including `closed`. List the case IDs whose times run backward and set them aside."
        ],
        "hint": "Look across missing milestones when comparing known times. A blank in the middle does not erase the timestamps on either side.",
        "refs": [
          1
        ],
        "example": {
          "title": "A missed reading and a real zero",
          "code": "import pandas as pd\n\nrain = pd.Series([0, None, 6])\nprint(rain.size, rain.count(), rain.mean())",
          "out": "3 2 3.0",
          "why": "There were three planned observations and two recorded readings. The dry day counts toward the average."
        }
      },
      {
        "title": "Choose the samples",
        "tasks": [
          "For each valid case, decide whether both endpoints are available for start to detection and separately for detection to containment.",
          "Measure each available interval in minutes. Track cases awaiting detection separately from detected cases still awaiting containment."
        ],
        "hint": "Try tracing a detected case that has no containment time. Which question can you already answer about it?",
        "refs": [
          1
        ],
        "concept": "Each mean describes a group of completed intervals. The set of cases can differ between milestones."
      },
      {
        "title": "Build the priority report",
        "tasks": [
          "For each priority, show each mean alongside the number of cases used and the number still unfinished at that stage.",
          "Keep full precision until the final display. Round means to one decimal and show when a mean has no observations.",
          "Include the invalid IDs separately. Check a priority by hand against the original rows."
        ],
        "hint": "The detection mean and containment mean can have different sample sizes for the same priority.",
        "refs": [
          0
        ]
      }
    ],
    "explain": "How could the reported containment mean fall while the number of unfinished cases rises?",
    "retry": "In a copy, make one detection time exactly equal to the start time. Predict the effect on the sample size and mean before checking your report."
  },
  "53": {
    "steps": [
      {
        "title": "Define the scope",
        "tasks": [
          "Inspect the `coverage` rows and list the distinct in-scope technique IDs.",
          "Choose a technique with several rules. Keep the rule names attached so a reader can trace your decision."
        ],
        "hint": "Each row describes one mapping. What would a row count measure if two rules mapped to the same technique?",
        "refs": [
          0
        ],
        "concept": "One technique can have several rules. The exercise uses only the mappings supplied in the file."
      },
      {
        "title": "Inspect the evidence for each rule",
        "tasks": [
          "Check `last_test` and look up the health of every source in `needs`. Record all reasons that keep a rule from qualifying.",
          "Distinguish a failed test from an unknown result. Identify any required source that is late, absent or missing from the lookup."
        ],
        "hint": "A pass describes the last test. Inspect what evidence exists about the feeds now.",
        "refs": [
          1
        ],
        "example": {
          "title": "A missing equipment report",
          "code": "kit = {\"helmet\": \"ready\", \"pads\": \"worn\"}\nprint(kit.get(\"pads\", \"unreported\"))\nprint(kit.get(\"gloves\", \"unreported\"))",
          "out": "worn\nunreported",
          "why": "A missing report and a known defect tell you different things. A lookup can preserve that distinction."
        }
      },
      {
        "title": "Report verified coverage",
        "tasks": [
          "Show each technique once as `covered` or `gap`. Identify a supporting rule if at least one passed with every required source healthy.",
          "Keep the blocking reasons for individual rules visible even if another rule qualifies.",
          "Report the covered count, distinct technique count and fraction. Reconcile these counts against your original scope."
        ],
        "hint": "Check a technique with mixed rule results in both row orders. The last rule you read must not decide the whole technique.",
        "refs": [
          0
        ]
      }
    ],
    "explain": "What can a successful replay establish when a required source is currently late?",
    "retry": "Add a second passing rule for an already covered technique. Predict which parts of the report should change and rerun it."
  },
  "54": {
    "steps": [
      {
        "title": "Set the evidence cutoff",
        "tasks": [
          "Find the record named by `opened_by`. Write down its session, user and device.",
          "Work only with evidence available through minute 18, including records at that minute. Check that your working set includes the user report."
        ],
        "hint": "The position of a record in the file does not establish when the analyst learned about it.",
        "refs": [
          0
        ],
        "concept": "A cutoff limits the investigation to what an analyst could have seen at one moment."
      },
      {
        "title": "Reconstruct the session",
        "tasks": [
          "Collect the alerted session’s evidence, including the alert itself. List IDs alongside minutes and event types in time order.",
          "Find the earliest relevant record and the latest one you can cite at the cutoff."
        ],
        "hint": "The event that opened the investigation may occur partway through the session.",
        "refs": [
          0
        ],
        "example": {
          "title": "Order a race log",
          "code": "laps = [(\"L2\", 11), (\"L3\", 9), (\"L1\", 9)]\nordered = sorted(laps, key=lambda lap: (lap[1], lap[0]))\nprint(ordered)",
          "out": "[('L1', 9), ('L3', 9), ('L2', 11)]",
          "why": "The key compares times first. The lap label makes ties repeatable without proving which tied lap came first."
        }
      },
      {
        "title": "Separate related activity",
        "tasks": [
          "List other sessions that share the user or device. For each one, identify the link and cite the record IDs that show it.",
          "Write one conclusion about the alerted session and one thing that remains unproven. Attach the relevant evidence IDs."
        ],
        "hint": "Keep session IDs distinct even when several records mention the same device. Shared infrastructure alone cannot identify who acted.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "What claim does the user report support, and what can it tell you about the other sessions?",
    "retry": "Move the user report to minute 19 in a copy. Predict which statements in the minute 18 assessment you would need to revise."
  },
  "55": {
    "steps": [
      {
        "title": "Read the control definitions",
        "tasks": [
          "Find the requested action in `controls`. Record its scope, required approver and rollback condition.",
          "Identify the target session from the request and trace it back to the opening alert. Keep this exercise entirely on paper or in local data."
        ],
        "hint": "A control definition tells you who could authorize an action. Look separately for evidence that they did.",
        "refs": [
          0
        ]
      },
      {
        "title": "Build two snapshots",
        "tasks": [
          "Create separate views through minute 20 and through minute 22. Include events at each boundary and exclude all later activity.",
          "For each view, identify the request, any matching approval, its scope and the evidence IDs you relied on."
        ],
        "hint": "A later observation must not change what the earlier analyst could have known.",
        "refs": [
          1
        ],
        "example": {
          "title": "Two views of a match",
          "code": "goals = [(8, \"red\"), (24, \"blue\")]\nfor minute in (15, 24):\n    seen = [team for t, team in goals if t <= minute]\n    print(minute, seen)",
          "out": "15 ['red']\n24 ['red', 'blue']",
          "why": "Both views use the same match record. The second goal is visible exactly at the later cutoff."
        }
      },
      {
        "title": "Draft the dry runs",
        "tasks": [
          "Produce one decision record per cutoff with the proposed action, target, approval status, affected sessions and evidence IDs.",
          "Include rollback and a specific check that would verify the intended effect. Label it as a proposed check and perform no actions."
        ],
        "hint": "A planned verification step should say what you would observe, without claiming that the observation has already happened.",
        "refs": [],
        "concept": "A dry run describes a proposed action and its consequences without changing anything."
      },
      {
        "title": "Compare the impact",
        "tasks": [
          "List the additional sessions affected by an account-wide action and by a device-wide action separately.",
          "Cite the links behind each list and state what separate authorization the broader options require."
        ],
        "hint": "A shared account and a shared device can lead you to different people. Keep the two comparisons separate.",
        "refs": [
          0
        ]
      }
    ],
    "explain": "Why might two plans name the same target and action but reach different approval decisions?",
    "retry": "Change the recorded approval to refer to another session in a copy. Predict what approval evidence still applies at minute 22, then rerun the dry run."
  },
  "56": {
    "steps": [
      {
        "title": "Rebuild the full timeline",
        "tasks": [
          "Read through `as_of`, including the cutoff. Order the evidence by minute and include record ID, session, event type and a brief description.",
          "Mark the decision, the recorded action and the checks that followed as separate entries."
        ],
        "hint": "When several sessions appear on the same timeline, an event type alone may not identify the right milestone.",
        "refs": [
          0
        ]
      },
      {
        "title": "Calculate the intervals",
        "tasks": [
          "For the targeted session, identify the export, opening alert and recorded hold. Cite the ID of each endpoint.",
          "Report the elapsed minutes from export to detection and from alert to hold. Verify both durations against the timeline."
        ],
        "hint": "Compare the timestamps of the request, approval and recorded hold. Which one describes the moment the control took effect?",
        "refs": []
      },
      {
        "title": "Evaluate recovery evidence",
        "tasks": [
          "Compare the access checks for the targeted session and the unaffected session. State what each check actually demonstrated.",
          "Test a copy without the final access checks. Make missing verification explicit in your report and test that the loss of evidence is visible."
        ],
        "hint": "A check on one session cannot stand in for a missing observation on another.",
        "refs": [
          1
        ],
        "example": {
          "title": "An unplayed match",
          "code": "scores = {\"home\": 0}\nassert scores[\"home\"] == 0\nassert \"away\" not in scores\nprint(\"Home score recorded. Away score unknown.\")",
          "out": "Home score recorded. Away score unknown.",
          "why": "The two assertions distinguish a recorded result from missing evidence. Filling every gap with a default score would hide that distinction."
        },
        "concept": "Verification is an observation of what happened after the action."
      },
      {
        "title": "Write the shift review",
        "tasks": [
          "Summarize observed impact, remaining unknowns and recovery evidence in at most 150 words. Cite IDs where they support your claims.",
          "Include one follow-up with an owner and a regression test. State what future result would make the test fail."
        ],
        "hint": "Use language the evidence supports. An export record alone does not establish a root cause or prove theft.",
        "refs": []
      }
    ],
    "explain": "If a hold is recorded but the verification is missing, which elapsed times can you still defend?",
    "retry": "Move `as_of` to the minute of the first access check. Predict which recovery claims remain supported and compare the shorter timeline."
  },
  "57": {
    "steps": [
      {
        "title": "Inspect the citations",
        "tasks": [
          "Work offline with `claims` and `facts`. Identify the claim ID, the statement and the cited fact ID on one record.",
          "Use Python to check the form of each citation and whether its ID exists. Keep unresolved references in the report."
        ],
        "hint": "A citation can have the right data type and still point to a fact that is absent.",
        "refs": [
          0,
          1
        ]
      },
      {
        "title": "Judge one claim at a time",
        "tasks": [
          "Compare each statement only with its cited fact. Check the subject, action, quantity and time where present.",
          "Record a brief reason and one label per claim ID. Use `supported`, `contradicted`, `unrelated` or `missing_citation`."
        ],
        "hint": "For a contradiction, identify the detail that conflicts directly. A fact about a different topic may leave the claim undecided.",
        "refs": [],
        "example": {
          "title": "What can a score sheet prove?",
          "code": "result = {\"seconds\": 48, \"lane\": 3}\nprint(result[\"seconds\"] == 49)\nprint(result.get(\"uniform\", \"unknown\"))",
          "out": "False\nunknown",
          "why": "A finish time of 49 seconds conflicts with the recorded time. A claim about a red uniform is unrelated because the score sheet says nothing about clothing."
        },
        "concept": "A citation points to a record. The content of that record determines what it supports."
      },
      {
        "title": "Rebuild the summary",
        "tasks": [
          "Use Python to assemble a table containing every claim ID, citation, judgment and reason. Check it against the input IDs.",
          "Produce a second summary from supported statements only. Check that each remaining sentence can be traced to its source."
        ],
        "hint": "An omitted claim can look like a deliberate rejection. Preserve the complete review table separately from the short summary.",
        "refs": [
          0
        ]
      }
    ],
    "explain": "How can a real fact ID and a correct subject still lead to an unsupported sentence?",
    "retry": "Replace a valid citation with an unknown ID while keeping the statement identical. Predict what changes in both outputs, then check."
  },
  "58": {
    "steps": [
      {
        "title": "Freeze the two policies",
        "tasks": [
          "Use the `cases` array. Check the distinct prediction labels and confirm each case ID appears once.",
          "Decide the original and stricter routes for every ID using only the prediction. Originally `urgent` and `routine` are automatic. The stricter policy also defers routine predictions."
        ],
        "hint": "Keep `truth` out of the routing step. A policy cannot use a human review that has yet to happen.",
        "refs": [
          0
        ],
        "example": {
          "title": "What the queue contains",
          "code": "from collections import Counter\n\nsizes = [\"small\", \"large\", \"small\"]\ntotals = Counter(sizes)\nprint(totals[\"small\"], totals[\"medium\"])",
          "out": "2 0",
          "why": "A Counter records how often each label occurs. Asking for a missing label returns zero."
        }
      },
      {
        "title": "Measure coverage and effort",
        "tasks": [
          "For each policy, report the count and fraction of all cases decided automatically. Keep the denominator identical.",
          "Total the review minutes for deferred cases. Compare the two totals and quantify the difference."
        ],
        "hint": "Two queues with the same number of deferred cases can still require different amounts of analyst time.",
        "refs": [
          1
        ],
        "concept": "Automatic coverage measures the share of cases handled without human review."
      },
      {
        "title": "Score the decisions",
        "tasks": [
          "Compare each automatic decision with its human label by case ID. Report wrong automatic decisions for each policy.",
          "List urgent IDs that each policy automatically treated as routine. Trace any change to the routing decisions you recorded earlier.",
          "Present both policies side by side with their coverage, errors and workload."
        ],
        "hint": "Deferring a case changes who decides it. That does not turn the automated prediction into a correct decision.",
        "refs": []
      }
    ],
    "explain": "Why might fewer automatic mistakes come at a cost even when no prediction changes?",
    "retry": "Change only the review time of a routine prediction in a copy. Predict which policy metrics will move and check the totals."
  },
  "59": {
    "steps": [
      {
        "title": "Trace the delivery order",
        "tasks": [
          "Read `deliveries` in file order, starting with no saved history. Ignore prior successes and simulated replies for this plan.",
          "Locate a repeated request and compare its ID with its case and target. Decide how you will distinguish delivery positions in the output."
        ],
        "hint": "The same case can contain more than one request. Decide which field establishes that a delivery has already arrived.",
        "refs": [
          0
        ],
        "example": {
          "title": "Keep the place in line",
          "code": "tickets = [\"A\", \"B\", \"A\"]\nfor position, ticket in enumerate(tickets, start=1):\n    print(position, ticket)",
          "out": "1 A\n2 B\n3 A",
          "why": "A ticket number identifies the ticket. The position identifies each arrival, even when the same ticket returns."
        },
        "concept": "A delivery is one arrival in the queue. A single request can arrive more than once."
      },
      {
        "title": "Apply the policy",
        "tasks": [
          "Check for repeated IDs before evaluating a delivery’s other fields. Keep a reason for every classification.",
          "For a first delivery, check for a nonempty target and an allowed action of `collect` or `hold`. Inspect the approver on hold requests.",
          "Choose one label for each delivery from `duplicate`, `rejected`, `awaiting_approval` and `ready`. A hold needs lead approval."
        ],
        "hint": "Separate what is allowed from what has been approved. A valid approver cannot make an unsupported action eligible.",
        "refs": [
          1
        ]
      },
      {
        "title": "Inspect the dry run",
        "tasks": [
          "Return the case, request ID, classification and reason in delivery order. Keep rows for duplicates and rejected requests.",
          "Compare the output length and ID sequence with the original file. Stop at the plan without sending requests or using credentials."
        ],
        "hint": "A dictionary keyed by request ID can lose a delivery even when its classification was correct.",
        "refs": []
      }
    ],
    "explain": "What would a reviewer lose if you removed duplicate deliveries before producing the plan?",
    "retry": "Append a second copy of a rejected request. Predict which reason should appear for that delivery, then test the ordering of your checks."
  },
  "60": {
    "steps": [
      {
        "title": "Prepare a restart",
        "tasks": [
          "Use the dry-run plan from exercise 59. Identify the ready requests and create a local success ledger from `prior_success` for the first run.",
          "Identify which ready IDs already have recorded successes. Decide how a reviewer will distinguish a skipped success from a new one."
        ],
        "hint": "A delivery history records arrivals. The success ledger records completed work. Compare their contents before starting.",
        "refs": [],
        "concept": "A ledger is a saved record that a new process can read after the original worker stops."
      },
      {
        "title": "Simulate one run",
        "tasks": [
          "Use only the ordered codes in `simulated_replies` for eligible requests. Make no service calls.",
          "Treat `200` as success. Retry only 5xx replies, allowing at most three attempts in total per ID per run.",
          "Distinguish a permanent error from an exhausted retry budget. Skip all previously successful IDs."
        ],
        "hint": "Count the first attempt when checking the budget. Requests can consume different numbers of replies.",
        "refs": [
          0
        ],
        "example": {
          "title": "A predictable practice drill",
          "code": "from unittest.mock import Mock\n\nserve = Mock(side_effect=[\"wide\", \"in\", \"in\"])\nprint(serve(), serve())\nprint(serve.call_count)",
          "out": "wide in\n2",
          "why": "The mock returns the next item each time it is called. The count shows how many items the drill actually consumed."
        }
      },
      {
        "title": "Write the audit trail",
        "tasks": [
          "Record attempted IDs, attempt numbers, status codes and final dispositions in a local audit file. Keep the run number visible.",
          "Save successful IDs to the ledger. Verify that no failed ID has been marked successful and that skipped IDs consumed no replies."
        ],
        "hint": "Someone reading the file should be able to explain the last outcome without guessing how many attempts came before it.",
        "refs": [
          1
        ]
      },
      {
        "title": "Run again from disk",
        "tasks": [
          "Reload the saved ledger for run two. Reset the simulated replies and attempt counts. Leave unsuccessful requests eligible.",
          "For each run, summarize new successes, skipped successes, permanent errors and exhausted retries.",
          "Use the audit trail to check the per-ID attempt limits and show that completed work was preserved."
        ],
        "hint": "Check that your second run would work in a fresh process. A variable retained in memory can hide a missing write.",
        "refs": [
          1
        ]
      }
    ],
    "explain": "What information must survive a restart, and which state should reset for the second simulation?",
    "retry": "Add a ready ID to a copy of the initial success ledger. Predict how many replies that ID will consume in each run, then verify both audit trails."
  }
};

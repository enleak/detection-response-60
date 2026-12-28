window.CHALLENGES = [
  {
    "id": 1,
    "topic": "Event basics",
    "title": "Count login events",
    "difficulty": "Easy",
    "minutes": 15,
    "lesson": [
      5,
      8
    ],
    "prerequisites": [],
    "dataset": "data/logins.txt",
    "scenario": "An analyst needs a sign-in summary for a shift. Count attempts per account and across the whole shift.",
    "input": "One username per line. You can copy the names into a Python list for this first task.",
    "expected": "Display each username and count once, then the overall number of attempts.",
    "constraints": "Count repeated names. Ignore empty lines. Keep names case-sensitive and support any number of users.",
    "checks": [
      "The six events belong to three users.",
      "The user counts add up to the total.",
      "An empty shift has total zero."
    ],
    "reading": [
      {
        "title": "Python · for statements",
        "url": "https://docs.python.org/3/tutorial/controlflow.html#for-statements"
      },
      {
        "title": "Python · Dictionaries",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#dictionaries"
      }
    ],
    "followup": "Add a new user twice. What changes in the report?",
    "tasks": [
      "Read the names in logins.txt. Treat each nonempty line as one login attempt.",
      "Print one line per username showing how many attempts that user made.",
      "Print a final total for all attempts, including repeats."
    ]
  },
  {
    "id": 2,
    "topic": "Event basics",
    "title": "Separate failed sign-ins",
    "difficulty": "Easy",
    "minutes": 15,
    "lesson": [
      6,
      7,
      13
    ],
    "prerequisites": [
      1
    ],
    "dataset": "data/auth.json",
    "scenario": "The console mixes successful and failed attempts. Build a failure feed for the analyst.",
    "input": "A JSON array with id, user, ip and a Boolean success field.",
    "expected": "Return the full failed records in input order and print their count.",
    "constraints": "Use the Boolean field. Count every row, including repeated deliveries. Keep the input intact.",
    "checks": [
      "Every returned record has success set to false.",
      "Five rows qualify.",
      "An all-success feed produces an empty result."
    ],
    "reading": [
      {
        "title": "Python · JSON decoding",
        "url": "https://docs.python.org/3/library/json.html#json.loads"
      },
      {
        "title": "Python · for statements",
        "url": "https://docs.python.org/3/tutorial/controlflow.html#for-statements"
      }
    ],
    "followup": "Return the successful records separately as well.",
    "tasks": [
      "Load auth.json and examine the success field on every attempt.",
      "Return the complete records for failed attempts in their original order.",
      "Print how many failed records you returned."
    ]
  },
  {
    "id": 3,
    "topic": "Event basics",
    "title": "Remove replayed events",
    "difficulty": "Easy",
    "minutes": 15,
    "lesson": [
      9,
      12
    ],
    "prerequisites": [
      2
    ],
    "dataset": "data/auth.json",
    "scenario": "A collector sometimes sends the same event twice. Prevent inflated daily totals.",
    "input": "A JSON array of login attempts. Replays share an id.",
    "expected": "Return one record per id in first-seen order, plus a count of removed rows.",
    "constraints": "Keep the first copy even if a later payload changes. Distinct IDs may share a user and IP.",
    "checks": [
      "Eight events remain after cleanup.",
      "Running cleanup twice removes nothing the second time."
    ],
    "reading": [
      {
        "title": "Python · Sets",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#sets"
      },
      {
        "title": "Python · Defining functions",
        "url": "https://docs.python.org/3/tutorial/controlflow.html#defining-functions"
      }
    ],
    "followup": "Explain how extra memory changes as the number of unique IDs grows.",
    "tasks": [
      "Read the events in file order and identify replays by event ID.",
      "Return the first full record for each ID, preserving the order in which IDs appeared.",
      "Print the number of records you removed."
    ]
  },
  {
    "id": 4,
    "topic": "Event basics",
    "title": "Find shared source IPs",
    "difficulty": "Easy",
    "minutes": 20,
    "lesson": [
      8,
      9
    ],
    "prerequisites": [
      3
    ],
    "dataset": "data/auth.json",
    "scenario": "A shared address can indicate a common gateway. Find the addresses used by multiple accounts.",
    "input": "A JSON array of login attempts. Each record has id, user, ip and success.",
    "expected": "List IPs with at least two distinct users. Include the sorted user list for each qualifying address.",
    "constraints": "Report each IP once in alphabetical order. Repeated attempts by one user count as one user.",
    "checks": [
      "Two addresses qualify.",
      "Duplicating the input leaves the result unchanged."
    ],
    "reading": [
      {
        "title": "Python · Dictionaries",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#dictionaries"
      },
      {
        "title": "Python · Sets",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#sets"
      }
    ],
    "followup": "Change the threshold without rewriting the report.",
    "tasks": [
      "Load auth.json in Python. Read the ip and user fields from every login attempt, successful or failed.",
      "For each IP, identify the distinct usernames that used it. Count a username only once per IP.",
      "Keep only IPs used by at least two different usernames.",
      "Print one line per qualifying IP. Sort the IPs alphabetically and sort the usernames on each line."
    ],
    "tasksIncludeRules": true,
    "example": "192.0.2.80  →  alex, sam\n203.0.113.9  →  alex, jo, ren"
  },
  {
    "id": 5,
    "topic": "Event basics",
    "title": "Rank accounts by failures",
    "difficulty": "Easy",
    "minutes": 20,
    "lesson": [
      8,
      26
    ],
    "prerequisites": [
      2
    ],
    "dataset": "data/auth.json",
    "scenario": "Decide which accounts deserve a closer look at shift handoff.",
    "input": "Login events and a positive integer limit. Start with a limit of two.",
    "expected": "Return up to the requested number of usernames with their failure counts, highest first.",
    "constraints": "Count each failed row. Break ties alphabetically. Omit users with no failures.",
    "checks": [
      "The first two accounts are tied on count.",
      "A limit above the number of accounts returns no duplicate rows."
    ],
    "reading": [
      {
        "title": "Python · Sorting by key",
        "url": "https://docs.python.org/3/howto/sorting.html#key-functions"
      },
      {
        "title": "Python · Dictionaries",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#dictionaries"
      }
    ],
    "followup": "Explain the costs of counting and ordering separately.",
    "tasks": [
      "Read auth.json and choose a positive limit. Start with two.",
      "Count failed attempts for each username and rank users by failure count, highest first.",
      "Return up to the requested number of names with their counts."
    ]
  },
  {
    "id": 6,
    "topic": "Event basics",
    "title": "Measure the cost of a lookup",
    "difficulty": "Medium",
    "minutes": 25,
    "lesson": [
      12,
      26
    ],
    "prerequisites": [
      4
    ],
    "dataset": "data/auth.json",
    "scenario": "An analyst repeatedly asks which users accessed a given IP. Compare two ways of answering at scale.",
    "input": "Login events and a sequence of IPs to check. Include a missing IP and repeat a query.",
    "expected": "For each query, return a sorted list of unique usernames. Compare two implementations and their memory costs.",
    "constraints": "One version may rescan the events for each query. The other must inspect each raw event only once across all queries.",
    "checks": [
      "Both versions agree for every query.",
      "Missing IPs yield empty lists.",
      "Explain the cost of producing ordered output separately."
    ],
    "reading": [
      {
        "title": "Python · Dictionaries",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#dictionaries"
      },
      {
        "title": "Python · Sets",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#sets"
      }
    ],
    "followup": "How would you choose between them for one query versus 10,000 queries?",
    "tasks": [
      "Choose a sequence of IP queries that includes a repeated IP and an absent IP.",
      "Write two versions of the lookup. For each query, return a sorted list of distinct users or an empty list if nobody matches.",
      "Run both versions on the same queries. Compare the answers, raw events inspected and extra memory needed."
    ]
  },
  {
    "id": 7,
    "topic": "Data quality",
    "title": "Audit a CSV export",
    "difficulty": "Easy",
    "minutes": 20,
    "lesson": [
      11,
      13,
      14
    ],
    "prerequisites": [
      1
    ],
    "dataset": "data/events.csv",
    "scenario": "An export from two collectors contains incomplete records. Decide which rows can be used.",
    "input": "CSV with four required columns, id, user, action and source. Data rows start at 1.",
    "expected": "Report valid and rejected counts and the data row numbers of all rejections.",
    "constraints": "Reject missing, blank or extra fields. Ignore surrounding whitespace. Honor quoted commas.",
    "checks": [
      "Five rows are usable.",
      "A short row does not stop processing.",
      "Two defects in one row count as one rejection."
    ],
    "reading": [
      {
        "title": "Python · DictReader",
        "url": "https://docs.python.org/3/library/csv.html#csv.DictReader"
      },
      {
        "title": "Python · Trimming whitespace",
        "url": "https://docs.python.org/3/library/stdtypes.html#str.strip"
      }
    ],
    "followup": "Label each rejected row with every applicable reason.",
    "tasks": [
      "Read events.csv, treating the first row as the header.",
      "Check each data row for exactly four populated fields. Record the position of every rejected row, starting at 1.",
      "Print the valid count, rejected count and rejected row numbers."
    ]
  },
  {
    "id": 8,
    "topic": "Data quality",
    "title": "Normalize audit records",
    "difficulty": "Easy",
    "minutes": 20,
    "lesson": [
      13,
      14
    ],
    "prerequisites": [
      7
    ],
    "dataset": "data/events.csv",
    "scenario": "Prepare a consistent stream of events for another analyst to query.",
    "input": "The same CSV, with only the rows passing the four-field policy from challenge 7.",
    "expected": "Write a JSON array of accepted records in input order. Keep the four original keys.",
    "constraints": "Trim every value and lowercase the action only. Leave the source file untouched.",
    "checks": [
      "Every output record has four nonempty fields.",
      "The source containing a comma remains a single string.",
      "Re-reading the file yields five objects."
    ],
    "reading": [
      {
        "title": "Python · DictReader",
        "url": "https://docs.python.org/3/library/csv.html#csv.DictReader"
      },
      {
        "title": "Python · JSON decoding",
        "url": "https://docs.python.org/3/library/json.html#json.loads"
      }
    ],
    "followup": "Export a separate rejection report with one entry per bad row.",
    "tasks": [
      "Apply the validation rules from 07 to events.csv.",
      "Trim all four fields of each accepted row and convert the action to lowercase.",
      "Save those records as a JSON array in a new file, preserving the original keys and row order."
    ]
  },
  {
    "id": 9,
    "topic": "Data quality",
    "title": "Recover a broken event stream",
    "difficulty": "Easy",
    "minutes": 20,
    "lesson": [
      11,
      13
    ],
    "prerequisites": [
      2
    ],
    "dataset": "data/raw.jsonl",
    "scenario": "A single corrupted line has interrupted a batch import. Preserve the readable events.",
    "input": "Newline-delimited JSON, one value per physical line.",
    "expected": "Return all JSON objects in order. For rejected lines, record the 1-based line number and either invalid_json or not_object.",
    "constraints": "Check syntax and top-level type only. A malformed object must not hide later records.",
    "checks": [
      "Six objects survive.",
      "The broken line and the valid array have different rejection reasons."
    ],
    "reading": [
      {
        "title": "Python · JSON decoding",
        "url": "https://docs.python.org/3/library/json.html#json.loads"
      },
      {
        "title": "Python · Handling exceptions",
        "url": "https://docs.python.org/3/tutorial/errors.html#handling-exceptions"
      }
    ],
    "followup": "Decide and document how blank lines should be treated.",
    "tasks": [
      "Read raw.jsonl one physical line at a time, starting at line 1.",
      "Keep each valid JSON object in input order. Continue reading after a bad line.",
      "Return the objects and a rejection report with each line number and reason, invalid_json or not_object."
    ]
  },
  {
    "id": 10,
    "topic": "Data quality",
    "title": "Validate nested fields",
    "difficulty": "Medium",
    "minutes": 25,
    "lesson": [
      12,
      14
    ],
    "prerequisites": [
      9
    ],
    "dataset": "data/raw.jsonl",
    "scenario": "Downstream counts are wrong when a collector sends an unexpected field type. Tighten the import contract.",
    "input": "The recovered objects from challenge 9. Each should carry id, actor.name and count.",
    "expected": "Return flat records with id, user and count. Report rejected object IDs and their invalid fields.",
    "constraints": "Require nonblank string IDs and names, and a nonnegative integer count. Zero is valid. Booleans are invalid. The supplied IDs are valid.",
    "checks": [
      "Three objects meet the contract.",
      "A null actor is rejected cleanly.",
      "The zero count is preserved."
    ],
    "reading": [
      {
        "title": "Python · Checking types",
        "url": "https://docs.python.org/3/library/functions.html#isinstance"
      },
      {
        "title": "Python · Dictionaries",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#dictionaries"
      }
    ],
    "followup": "Support a second collector that stores the username under actor.handle.",
    "tasks": [
      "Take the recovered objects from 09. Check id, actor.name and count against the rules below.",
      "Return accepted records with just three top-level fields, id, user and count. Use the actor’s name for user.",
      "For each rejected object, report its ID and every field that failed validation."
    ]
  },
  {
    "id": 11,
    "topic": "Data quality",
    "title": "Verify an export round trip",
    "difficulty": "Medium",
    "minutes": 25,
    "lesson": [
      13,
      19
    ],
    "prerequisites": [
      8
    ],
    "dataset": "data/events.csv",
    "scenario": "Check whether an audit extract survives a handoff through a CSV file.",
    "input": "Use the same four-field validation and normalization policy as challenges 7 and 8.",
    "expected": "Write the usable events to CSV, reload them and report the number of mismatched records.",
    "constraints": "Preserve row order and the original column names. Compare every value and detect missing or extra rows.",
    "checks": [
      "The original round trip has zero mismatches.",
      "A deliberate edit to one field produces one mismatch.",
      "A deleted final row is detected."
    ],
    "reading": [
      {
        "title": "Python · DictWriter",
        "url": "https://docs.python.org/3/library/csv.html#csv.DictWriter"
      },
      {
        "title": "Python · DictReader",
        "url": "https://docs.python.org/3/library/csv.html#csv.DictReader"
      }
    ],
    "followup": "Compare the results after changing only the order of the CSV columns.",
    "tasks": [
      "Prepare the accepted, normalized rows from 08. Write them to a new CSV and read it back.",
      "Compare each reloaded row with the corresponding original normalized row, including all four fields.",
      "Print the number of mismatched records. Repeat with one edited value and then a missing final row."
    ]
  },
  {
    "id": 12,
    "topic": "Time windows",
    "title": "Rebuild an incident timeline",
    "difficulty": "Easy",
    "minutes": 20,
    "lesson": [
      13,
      28
    ],
    "prerequisites": [
      7
    ],
    "dataset": "data/timeline.csv",
    "scenario": "Two collectors use different offsets and send records out of order. Reconstruct the sequence for an investigator.",
    "input": "CSV with id, ISO 8601 time including an offset, user and result. All times are valid.",
    "expected": "Print the event IDs with UTC timestamps in chronological order.",
    "constraints": "Compare instants, not raw timestamp strings. Preserve input order for simultaneous events.",
    "checks": [
      "The third input row falls between the first two in UTC.",
      "All ten records appear once."
    ],
    "reading": [
      {
        "title": "Python · UTC offsets and time zones",
        "url": "https://docs.python.org/3/library/datetime.html#aware-and-naive-objects"
      },
      {
        "title": "Python · Sorting by key",
        "url": "https://docs.python.org/3/howto/sorting.html#key-functions"
      }
    ],
    "followup": "What should happen if an event arrives without an offset?",
    "tasks": [
      "Read each event’s id and time from timeline.csv.",
      "Convert the timestamps to UTC and put the events in chronological order.",
      "Print each event ID alongside its UTC timestamp."
    ]
  },
  {
    "id": 13,
    "topic": "Time windows",
    "title": "Count fixed time buckets",
    "difficulty": "Easy",
    "minutes": 20,
    "lesson": [
      8,
      28
    ],
    "prerequisites": [
      12
    ],
    "dataset": "data/timeline.csv",
    "scenario": "Create a five-minute chart of failed logins for the shift.",
    "input": "The timeline, grouped by user and UTC interval. Result values are fail or ok.",
    "expected": "Emit user, interval start and failure count for every nonempty failure bucket.",
    "constraints": "Anchor buckets at UTC midnight. Include the start, exclude the end. Ignore successes. Sort by interval start then user.",
    "checks": [
      "An event at 12:05 belongs to the new interval.",
      "Counts sum to eight failures."
    ],
    "reading": [
      {
        "title": "Python · UTC offsets and time zones",
        "url": "https://docs.python.org/3/library/datetime.html#aware-and-naive-objects"
      },
      {
        "title": "Python · Dictionaries",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#dictionaries"
      }
    ],
    "followup": "Change to ten-minute buckets. Which intervals merge?",
    "tasks": [
      "Use the UTC timeline from 12. Include failed attempts only.",
      "Count failures for each user in each fixed five-minute interval.",
      "Print one row per nonempty interval and user with the user, UTC interval start and failure count."
    ]
  },
  {
    "id": 14,
    "topic": "Time windows",
    "title": "Detect a rolling failure burst",
    "difficulty": "Medium",
    "minutes": 35,
    "lesson": [
      28,
      29
    ],
    "prerequisites": [
      12
    ],
    "dataset": "data/timeline.csv",
    "scenario": "A fixed chart can miss bursts spanning two intervals. Look back five minutes from each failed login.",
    "input": "Chronological events, with independent histories for each user.",
    "expected": "Emit the triggering event ID, user and current count for every failure with at least three failures in the last five minutes.",
    "constraints": "Include the current event and exclude one exactly 300 seconds earlier. Successes do not reset history. Emit in time order.",
    "checks": [
      "The first alert occurs at 12:05:20 UTC.",
      "The event at 12:10:20 UTC has only two qualifying failures.",
      "One user never triggers."
    ],
    "reading": [
      {
        "title": "Python · UTC offsets and time zones",
        "url": "https://docs.python.org/3/library/datetime.html#aware-and-naive-objects"
      },
      {
        "title": "Python · Double-ended queues",
        "url": "https://docs.python.org/3/library/collections.html#collections.deque"
      }
    ],
    "followup": "Compare the work required by a full rescan and a rolling history as the stream grows.",
    "tasks": [
      "Process login attempts in chronological order.",
      "For each failure, determine how many failures that user had in the preceding five minutes, including this attempt.",
      "Whenever the count is at least three, print the triggering event ID, username and count."
    ]
  },
  {
    "id": 15,
    "topic": "Time windows",
    "title": "Suppress repeated alerts",
    "difficulty": "Medium",
    "minutes": 30,
    "lesson": [
      17,
      29,
      30
    ],
    "prerequisites": [
      14
    ],
    "dataset": "data/timeline.csv",
    "scenario": "Repeated alerts during one burst create duplicate tickets. Report only threshold crossings.",
    "input": "The rolling three-failure rule from challenge 14 and the same event feed.",
    "expected": "Report the first qualifying ID for each new burst per account.",
    "constraints": "Before each failure, check whether fewer than three prior failures remain in the rolling window. Alert only if this event reaches three. Expired events no longer count.",
    "checks": [
      "The fixture yields two distinct crossings.",
      "The fourth failure in a still-active burst does not alert."
    ],
    "reading": [
      {
        "title": "Python · Double-ended queues",
        "url": "https://docs.python.org/3/library/collections.html#collections.deque"
      },
      {
        "title": "Python · A first unit test",
        "url": "https://docs.python.org/3/library/unittest.html#basic-example"
      }
    ],
    "followup": "Compare this policy with suppressing all alerts for ten minutes after a trigger.",
    "tasks": [
      "Replay the same timeline and five-minute window as 14.",
      "Identify when each account crosses from fewer than three failures to three. Suppress further alerts while the count stays at or above three.",
      "Report the first triggering ID for each separate burst per user."
    ]
  },
  {
    "id": 16,
    "topic": "Time windows",
    "title": "Test the window boundaries",
    "difficulty": "Medium",
    "minutes": 30,
    "lesson": [
      19,
      30
    ],
    "prerequisites": [
      14
    ],
    "dataset": "data/timeline.csv",
    "scenario": "A detector change might silently alter the five-minute rule. Preserve its behavior with regression tests.",
    "input": "The event feed and small variations you create for the rolling rule in challenge 14.",
    "expected": "Write automated tests asserting the exact trigger IDs for each case.",
    "constraints": "Cover the 299-second and 300-second boundaries, interleaved users, intervening successes and empty input. Allow no network calls.",
    "checks": [
      "All five cases run from one command.",
      "A temporary change to include the left boundary breaks at least one test."
    ],
    "reading": [
      {
        "title": "Python · A first unit test",
        "url": "https://docs.python.org/3/library/unittest.html#basic-example"
      },
      {
        "title": "Python · UTC offsets and time zones",
        "url": "https://docs.python.org/3/library/datetime.html#aware-and-naive-objects"
      }
    ],
    "followup": "Add equal timestamps and verify the original row order breaks ties.",
    "tasks": [
      "Prepare small test cases for the detector from 14 covering every case listed below.",
      "Write down the exact trigger IDs you expect for each input before running it.",
      "Turn each prediction into an automated test and run the suite locally."
    ]
  },
  {
    "id": 17,
    "topic": "API enrichment",
    "title": "Prepare an IP lookup list",
    "difficulty": "Easy",
    "minutes": 15,
    "lesson": [
      9,
      23
    ],
    "prerequisites": [
      3
    ],
    "dataset": "data/lookups.json",
    "scenario": "Each enrichment lookup has a cost. Prepare a minimal batch of valid addresses.",
    "input": "Read the ips array. Ignore the simulated responses for now.",
    "expected": "Return valid IPv4 addresses once in first-seen order and list rejected inputs separately.",
    "constraints": "Use syntax validation only. The fixture uses documentation addresses. Do not send requests.",
    "checks": [
      "Six unique addresses pass.",
      "The invalid token is reported once.",
      "A repeated valid address is not a rejection."
    ],
    "reading": [
      {
        "title": "Python · Address validation",
        "url": "https://docs.python.org/3/library/ipaddress.html#ipaddress.ip_address"
      },
      {
        "title": "Python · Sets",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#sets"
      }
    ],
    "followup": "Add IPv6 support and deduplicate equivalent spellings.",
    "tasks": [
      "Read the ips array in lookups.json without using the simulated replies.",
      "Identify valid IPv4 addresses and separate the rejected inputs.",
      "Return the valid addresses once each in first-seen order and a separate list of rejections."
    ]
  },
  {
    "id": 18,
    "topic": "API enrichment",
    "title": "Classify API responses",
    "difficulty": "Medium",
    "minutes": 25,
    "lesson": [
      21,
      23,
      24
    ],
    "prerequisites": [
      17
    ],
    "dataset": "data/lookups.json",
    "scenario": "An enrichment service can fail before, during or after a response. Give each address a useful outcome.",
    "input": "For every unique valid IP, use its first simulated response. The body field is JSON text.",
    "expected": "Output the IP and one outcome from timeout, http_error, invalid_json, invalid_shape or ok. For ok include region and score.",
    "constraints": "Check transport first, then status 200, JSON syntax and fields. Require a nonempty string region and an integer score from 0 to 10. Never send traffic.",
    "checks": [
      "Score zero is valid.",
      "A denied response is an HTTP error.",
      "Broken JSON and missing fields receive different labels."
    ],
    "reading": [
      {
        "title": "Requests · JSON response content",
        "url": "https://requests.readthedocs.io/en/latest/user/quickstart/#json-response-content"
      },
      {
        "title": "Python · Handling exceptions",
        "url": "https://docs.python.org/3/tutorial/errors.html#handling-exceptions"
      }
    ],
    "followup": "Add a response with a Boolean score. Which outcome should it receive?",
    "tasks": [
      "Take the first simulated reply for each distinct valid IP from 17.",
      "Classify each reply as timeout, http_error, invalid_json, invalid_shape or ok.",
      "Print the IP and outcome for each reply. Include region and score on successful rows."
    ]
  },
  {
    "id": 19,
    "topic": "API enrichment",
    "title": "Bound retries and cache results",
    "difficulty": "Medium",
    "minutes": 30,
    "lesson": [
      23,
      24
    ],
    "prerequisites": [
      18
    ],
    "dataset": "data/lookups.json",
    "scenario": "An analyst reruns lookups after temporary failures. Keep requests bounded and preserve every input position.",
    "input": "Use the ordered responses for each address as successive simulated attempts. Reuse the outcome rules from challenge 18.",
    "expected": "Report one final outcome per original input, including invalid addresses, and the total number of simulated calls.",
    "constraints": "Retry only timeouts, 429 or 5xx, at most three attempts per address. Stop when fixtures run out. Reuse successful results. No network or real sleeps.",
    "checks": [
      "The duplicate successful lookup makes no extra call.",
      "The denied address is tried once.",
      "The final address exhausts three attempts."
    ],
    "reading": [
      {
        "title": "Requests · Errors and exceptions",
        "url": "https://requests.readthedocs.io/en/latest/user/quickstart/#errors-and-exceptions"
      },
      {
        "title": "Python · Simulating a sequence of calls",
        "url": "https://docs.python.org/3/library/unittest.mock.html#unittest.mock.Mock.side_effect"
      }
    ],
    "followup": "Describe when an old cached response should expire.",
    "tasks": [
      "Process the original IP list in order, including invalid and repeated entries.",
      "Simulate each lookup using the replies in sequence and the retry rules below. Count each simulated call.",
      "Report one final outcome per input in original order and print the total call count."
    ]
  },
  {
    "id": 20,
    "topic": "API enrichment",
    "title": "Build a safe request preview",
    "difficulty": "Medium",
    "minutes": 20,
    "lesson": [
      21,
      22
    ],
    "prerequisites": [
      2
    ],
    "dataset": "data/pages.json",
    "scenario": "Review how a client would ask for the first page of open alerts without contacting a service.",
    "input": "The query object and start cursor. Use a local placeholder called DUMMY_TOKEN for authorization.",
    "expected": "Display the encoded /events path with query fields and cursor, and a redacted Authorization header preview.",
    "constraints": "Construct the preview offline. If the placeholder is missing or empty, return a configuration error. Never use a real token.",
    "checks": [
      "The source value round-trips through query decoding.",
      "No token value appears in console output.",
      "Missing configuration produces no request preview."
    ],
    "reading": [
      {
        "title": "Python · Encoding query parameters",
        "url": "https://docs.python.org/3/library/urllib.parse.html#urllib.parse.urlencode"
      },
      {
        "title": "Python · Read environment variables",
        "url": "https://docs.python.org/3/library/os.html#os.getenv"
      }
    ],
    "followup": "Test a source value containing an ampersand.",
    "tasks": [
      "Read the query and start cursor from pages.json. Use only a dummy local token.",
      "Build an encoded /events path including the query parameters and cursor.",
      "Print the path and a redacted Authorization header. Repeat without the placeholder to verify the error."
    ]
  },
  {
    "id": 21,
    "topic": "API enrichment",
    "title": "Stop a pagination loop",
    "difficulty": "Medium",
    "minutes": 30,
    "lesson": [
      24,
      25
    ],
    "prerequisites": [
      3
    ],
    "dataset": "data/pages.json",
    "scenario": "An alert export spans pages and may repeat items or cursors. Make incomplete exports visible.",
    "input": "Start at the start cursor. Each simulated page contains items and a next cursor.",
    "expected": "Return distinct alert IDs in first-seen order, pages visited and a final state of complete, missing_page or cycle.",
    "constraints": "Only a null next cursor means complete. Never fetch an already visited cursor again. Use local data only.",
    "checks": [
      "The clean fixture yields four unique IDs over three pages.",
      "Redirect the last cursor to the first and detect the loop.",
      "A missing page preserves earlier IDs."
    ],
    "reading": [
      {
        "title": "Python · Sets",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#sets"
      },
      {
        "title": "Python · A first unit test",
        "url": "https://docs.python.org/3/library/unittest.html#basic-example"
      }
    ],
    "followup": "Allow an operator to set a page budget and label a truncated result.",
    "tasks": [
      "Start at the supplied cursor and visit the local pages in sequence.",
      "Collect each alert ID once in first-seen order and count pages visited.",
      "Return the IDs, page count and stopping reason, complete, missing_page or cycle."
    ]
  },
  {
    "id": 22,
    "topic": "pandas & risk",
    "title": "Inspect a pandas DataFrame",
    "difficulty": "Easy",
    "minutes": 20,
    "lesson": [
      31
    ],
    "prerequisites": [
      8
    ],
    "dataset": "data/findings.json",
    "scenario": "A scanner export mixes numbers, text and missing fields. Check what pandas actually loaded before calculating risk.",
    "input": "Load only the findings array into a pandas DataFrame. Each record has a row number, host, score and issues.",
    "expected": "Display table dimensions, column types, null counts and row numbers with blank host strings.",
    "constraints": "Keep the original values. Report whitespace-only hosts separately from nulls. Use a local environment with pandas installed.",
    "checks": [
      "The table has ten rows and four columns.",
      "A score of zero is present data.",
      "A blank host has its own flag."
    ],
    "reading": [
      {
        "title": "pandas · Working with tables",
        "url": "https://pandas.pydata.org/docs/getting_started/intro_tutorials/01_table_oriented.html"
      },
      {
        "title": "pandas · Missing values",
        "url": "https://pandas.pydata.org/docs/user_guide/missing_data.html"
      }
    ],
    "followup": "Explain why a populated score field can still be unusable.",
    "tasks": [
      "Load the findings array into a pandas DataFrame without cleaning it.",
      "Print its row and column counts, each column’s type and its null count.",
      "List the source row numbers where host is an empty or whitespace-only string."
    ]
  },
  {
    "id": 23,
    "topic": "pandas & risk",
    "title": "Clean vulnerability findings",
    "difficulty": "Medium",
    "minutes": 25,
    "lesson": [
      14,
      32
    ],
    "prerequisites": [
      22
    ],
    "dataset": "data/findings.json",
    "scenario": "Only usable findings should enter the exposure report. Preserve a trail of rejected rows.",
    "input": "Use the pandas DataFrame from challenge 22, with mixed score types and padded hostnames.",
    "expected": "Produce a clean pandas table and a second table with rejected row numbers and reasons.",
    "constraints": "Trim and lowercase hosts. Require a nonblank host, a numeric score from 0 to 10 inclusive and a nonempty list of issue IDs. Accept numeric strings. Preserve row numbers and keep zero scores.",
    "checks": [
      "Five rows are accepted.",
      "No row disappears or lands in both tables.",
      "Accepted scores have a numeric type."
    ],
    "reading": [
      {
        "title": "pandas · Missing values",
        "url": "https://pandas.pydata.org/docs/user_guide/missing_data.html"
      },
      {
        "title": "Python · Trimming whitespace",
        "url": "https://docs.python.org/3/library/stdtypes.html#str.strip"
      }
    ],
    "followup": "Add two defects to one row and preserve both reasons.",
    "tasks": [
      "Validate host, score and issues for each finding from 22.",
      "Create a clean pandas table of accepted findings with normalized hosts and numeric scores.",
      "Create a second table listing the source row number and reasons for each rejection."
    ]
  },
  {
    "id": 24,
    "topic": "pandas & risk",
    "title": "Count distinct exposures",
    "difficulty": "Medium",
    "minutes": 25,
    "lesson": [
      32,
      33
    ],
    "prerequisites": [
      23
    ],
    "dataset": "data/findings.json",
    "scenario": "One scan can report multiple issues per host and multiple observations per issue.",
    "input": "Use the cleaned pandas DataFrame from challenge 23.",
    "expected": "Produce one row per host and issue pair with its highest observed score. Also display the number of distinct issues across all hosts.",
    "constraints": "Expand list entries without losing the host. Count repeated pairs only once. Keep zero scores.",
    "checks": [
      "Five host and issue pairs remain.",
      "The same issue on two hosts counts once in the global issue count.",
      "Repeated observations retain the highest score."
    ],
    "reading": [
      {
        "title": "pandas · Expanding list values",
        "url": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.explode.html"
      },
      {
        "title": "pandas · Summary statistics",
        "url": "https://pandas.pydata.org/docs/getting_started/intro_tutorials/06_calculate_statistics.html"
      }
    ],
    "followup": "Compare three totals for source rows, host and issue pairs, and distinct issues.",
    "tasks": [
      "Start with the cleaned findings from 23. Identify each host and issue combination.",
      "Produce one row per distinct pair showing its highest observed score.",
      "Print the number of different issue IDs across all hosts combined."
    ]
  },
  {
    "id": 25,
    "topic": "pandas & risk",
    "title": "Find ownership gaps",
    "difficulty": "Medium",
    "minutes": 25,
    "lesson": [
      33,
      35
    ],
    "prerequisites": [
      24
    ],
    "dataset": "data/findings.json",
    "scenario": "A remediation queue needs an owner, even when a host is absent from inventory.",
    "input": "Use the pandas table of distinct exposures from challenge 24, plus the inventory and watch arrays.",
    "expected": "Attach team and a Boolean watch flag to every pair. Report the number of unowned pairs on the watch list.",
    "constraints": "Use unassigned for missing owners. Do not create findings for unused inventory hosts. Fail clearly on duplicate inventory hosts.",
    "checks": [
      "The enriched table has five rows.",
      "One watched pair lacks an owner.",
      "Every pair still has its original score."
    ],
    "reading": [
      {
        "title": "pandas · Combining tables",
        "url": "https://pandas.pydata.org/docs/getting_started/intro_tutorials/08_combine_dataframes.html"
      },
      {
        "title": "Python · A first unit test",
        "url": "https://docs.python.org/3/library/unittest.html#basic-example"
      }
    ],
    "followup": "Summarize watched pairs by team, including unassigned.",
    "tasks": [
      "Check inventory for duplicate hosts before using the exposure table from 24.",
      "Add the owning team and a Boolean watch-list flag to every exposure pair.",
      "Report how many watched pairs have no assigned owner."
    ]
  },
  {
    "id": 26,
    "topic": "pandas & risk",
    "title": "Publish a risk summary",
    "difficulty": "Medium",
    "minutes": 30,
    "lesson": [
      33,
      34
    ],
    "prerequisites": [
      24
    ],
    "dataset": "data/findings.json",
    "scenario": "Prepare a reproducible host ranking for the on-call handoff.",
    "input": "Use the distinct exposures from challenge 24 in pandas. Keep the maximum score per pair.",
    "expected": "Write a CSV with host, issue_count, high_count and max_score. Print the highest-ranked host.",
    "constraints": "High means a score of at least 7. Rank by high_count descending, then max_score descending, then host alphabetically. Keep hosts with no high findings.",
    "checks": [
      "Four hosts appear.",
      "Exactly three pairs count as high.",
      "The exported header has no index column."
    ],
    "reading": [
      {
        "title": "pandas · Summary statistics",
        "url": "https://pandas.pydata.org/docs/getting_started/intro_tutorials/06_calculate_statistics.html"
      },
      {
        "title": "Python · DictWriter",
        "url": "https://docs.python.org/3/library/csv.html#csv.DictWriter"
      }
    ],
    "followup": "Change the high threshold to 9 and explain which rankings move.",
    "tasks": [
      "For each host from 24, calculate its distinct issue count, high issue count and maximum score.",
      "Rank the hosts using the rules below and save a CSV with host, issue_count, high_count and max_score.",
      "Print the top-ranked host."
    ]
  },
  {
    "id": 27,
    "topic": "SQL",
    "title": "Load an audit table",
    "difficulty": "Easy",
    "minutes": 20,
    "lesson": [
      13,
      27
    ],
    "prerequisites": [
      7
    ],
    "dataset": "data/audit.csv",
    "scenario": "Make a CSV searchable during an investigation without modifying the evidence file.",
    "input": "Load the CSV into an in-memory SQLite table named audit. The minute field is an integer offset from shift start. Other fields are text.",
    "expected": "Print the imported row count and the failed event IDs in chronological order.",
    "constraints": "Use id as a unique key. Bind insert values as parameters. Order ties by ID.",
    "checks": [
      "Nine events load.",
      "Four failures are returned.",
      "A duplicate ID is rejected."
    ],
    "reading": [
      {
        "title": "Python · SQLite tutorial",
        "url": "https://docs.python.org/3/library/sqlite3.html#tutorial"
      },
      {
        "title": "SQLite · SELECT statements",
        "url": "https://www.sqlite.org/lang_select.html"
      }
    ],
    "followup": "Make a second run reproducible against a fresh database.",
    "tasks": [
      "Create the in-memory audit table with the specified columns and import audit.csv.",
      "Print how many rows were inserted.",
      "Query the table for failed events and print their IDs in chronological order."
    ]
  },
  {
    "id": 28,
    "topic": "SQL",
    "title": "Report SQL failure rates",
    "difficulty": "Medium",
    "minutes": 20,
    "lesson": [
      26,
      33
    ],
    "prerequisites": [
      27
    ],
    "dataset": "data/audit.csv",
    "scenario": "High volume alone can mislead the on-call analyst. Compare each account’s proportion of failures.",
    "input": "The audit table from challenge 27.",
    "expected": "Return one row per user with attempts, failures and failure percentage rounded to one decimal place.",
    "constraints": "Calculate in SQL. Include users with only successes. Sort by unrounded failure rate descending and user ascending.",
    "checks": [
      "Three accounts appear.",
      "One user has zero failures.",
      "The percentages include a fractional value."
    ],
    "reading": [
      {
        "title": "SQLite · Aggregate functions",
        "url": "https://www.sqlite.org/lang_aggfunc.html"
      },
      {
        "title": "SQLite · SELECT statements",
        "url": "https://www.sqlite.org/lang_select.html"
      }
    ],
    "followup": "Apply a minimum of two attempts before ranking users.",
    "tasks": [
      "Use SQL to count total attempts and failures for every user in audit.",
      "Calculate each user’s failure percentage in SQL.",
      "Return one row per user with username, attempts, failures and percentage rounded to one decimal place."
    ]
  },
  {
    "id": 29,
    "topic": "SQL",
    "title": "Trace shared devices",
    "difficulty": "Medium",
    "minutes": 25,
    "lesson": [
      9,
      33
    ],
    "prerequisites": [
      27
    ],
    "dataset": "data/audit.csv",
    "scenario": "Map which accounts touched the same device, regardless of login outcome.",
    "input": "The audit table from challenge 27, including repeated visits.",
    "expected": "Use SQL to return each unique combination of device, first user and second user once.",
    "constraints": "Require two different users. Put the alphabetically earlier user first. Avoid mirrored and duplicate results.",
    "checks": [
      "Two devices produce pairs.",
      "Repeated visits by one user create no new pair."
    ],
    "reading": [
      {
        "title": "SQLite · SELECT statements",
        "url": "https://www.sqlite.org/lang_select.html"
      },
      {
        "title": "Python · Sets",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#sets"
      }
    ],
    "followup": "Count distinct shared devices per user pair.",
    "tasks": [
      "Identify devices used by more than one account in audit.",
      "Use SQL to find all distinct pairs of users for each shared device.",
      "Return one row per device and pair with the device, first username and second username."
    ]
  },
  {
    "id": 30,
    "topic": "SQL",
    "title": "Correlate failures with recovery",
    "difficulty": "Hard",
    "minutes": 35,
    "lesson": [
      28,
      29
    ],
    "prerequisites": [
      27
    ],
    "dataset": "data/audit.csv",
    "scenario": "Measure the delay between a failed login and the next success for the same account.",
    "input": "The audit table. Minute offsets are measured from the same shift start.",
    "expected": "For every failure return its ID, the first later success ID and elapsed minutes. Use nulls for unmatched failures.",
    "constraints": "Use SQL. Match by account across devices, strictly later minutes only. Break ties by success ID. Allow one success to explain multiple failures.",
    "checks": [
      "Four failure rows survive.",
      "One row has no later success.",
      "One success matches two failures."
    ],
    "reading": [
      {
        "title": "SQLite · SELECT statements",
        "url": "https://www.sqlite.org/lang_select.html"
      },
      {
        "title": "SQLite · Window functions",
        "url": "https://www.sqlite.org/windowfunctions.html"
      }
    ],
    "followup": "Restrict matches to the original device and compare unmatched counts.",
    "tasks": [
      "Start with every failed event in audit.",
      "Use SQL to find the first strictly later success for the same account, even on another device.",
      "Return each failure ID, matching success ID and minutes elapsed. Show nulls when no success matches."
    ]
  },
  {
    "id": 31,
    "topic": "Engineering",
    "title": "Isolate incident queues",
    "difficulty": "Medium",
    "minutes": 25,
    "lesson": [
      15,
      16,
      17
    ],
    "prerequisites": [
      3
    ],
    "dataset": "data/cases.json",
    "scenario": "Two shifts reuse incident numbers. Make sure updating one queue never changes the other.",
    "input": "An ordered array of open and close actions. The same case ID can appear in separate queues.",
    "expected": "Build a queue class. Display sorted active IDs per queue and the number of rejected actions.",
    "constraints": "Reject opening an active ID and closing an inactive ID. A closed case can reopen. Keep state on each instance.",
    "checks": [
      "Three actions are rejected.",
      "One ID is active in both queues at the end.",
      "Starting a fresh queue yields no cases."
    ],
    "reading": [
      {
        "title": "Python · Class and instance variables",
        "url": "https://docs.python.org/3/tutorial/classes.html#class-and-instance-variables"
      },
      {
        "title": "Python · Defining functions",
        "url": "https://docs.python.org/3/tutorial/controlflow.html#defining-functions"
      }
    ],
    "followup": "Add a read-only history of accepted changes for each queue.",
    "tasks": [
      "Build a queue class that handles open and close actions for case IDs.",
      "Replay cases.json in order, keeping each queue independent.",
      "Display the sorted active case IDs for each queue and the number of rejected actions."
    ]
  },
  {
    "id": 32,
    "topic": "Engineering",
    "title": "Catch a state regression",
    "difficulty": "Medium",
    "minutes": 25,
    "lesson": [
      19,
      27
    ],
    "prerequisites": [
      31
    ],
    "dataset": "data/cases.json",
    "scenario": "Protect the queue against a change that accidentally shares state between shifts.",
    "input": "Your queue class and the action sequence from challenge 31.",
    "expected": "Create a test module that checks independent instances, duplicate opens, missing closes and reopening.",
    "constraints": "Use a local scratch Git repository. Commit the passing baseline. Temporarily introduce a shared-state defect, inspect the diff, then undo only your change.",
    "checks": [
      "At least one test detects the defect.",
      "Tests pass again after repair.",
      "The final diff contains no temporary defect."
    ],
    "reading": [
      {
        "title": "Python · A first unit test",
        "url": "https://docs.python.org/3/library/unittest.html#basic-example"
      },
      {
        "title": "Git · Recording changes",
        "url": "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository"
      }
    ],
    "followup": "Describe the smallest sequence that exposes cross-queue contamination.",
    "tasks": [
      "Create a test module for 31 covering independent queues, duplicate opens, missing closes and reopening.",
      "Run the tests in a scratch Git repository and commit the passing baseline.",
      "Temporarily make the queues share state. Identify the failing test, inspect the diff, undo your edit and verify the suite passes."
    ]
  },
  {
    "id": 33,
    "topic": "Engineering",
    "title": "Package a triage command",
    "difficulty": "Medium",
    "minutes": 35,
    "lesson": [
      20,
      27
    ],
    "prerequisites": [
      31
    ],
    "dataset": "data/cases.json",
    "scenario": "Make the shift report usable from a terminal without editing source code.",
    "input": "Accept a path to the action file and an optional queue name.",
    "expected": "On success print the active IDs and rejection count for the selected queues. On failure write a diagnostic to stderr and exit nonzero.",
    "constraints": "Report an unknown queue, a missing file and malformed JSON distinctly. Keep imports free of output and file access.",
    "checks": [
      "Filtering to one queue excludes the other’s rejections.",
      "The default shows both queues.",
      "Invalid input yields no partial report."
    ],
    "reading": [
      {
        "title": "Python · Command-line arguments",
        "url": "https://docs.python.org/3/howto/argparse.html"
      },
      {
        "title": "Python · Handling exceptions",
        "url": "https://docs.python.org/3/tutorial/errors.html#handling-exceptions"
      }
    ],
    "followup": "Add an optional output file and test an unwritable destination.",
    "tasks": [
      "Make a terminal command that accepts a file path and an optional queue name.",
      "Run it with and without a queue filter. Print the active IDs and rejection count for the selected queues.",
      "Test each error below. Write the diagnostic to stderr, return a nonzero exit code and suppress partial output."
    ]
  },
  {
    "id": 34,
    "topic": "Detection operations",
    "title": "Parse a mixed collector log",
    "difficulty": "Easy",
    "minutes": 20,
    "lesson": [
      12,
      14
    ],
    "prerequisites": [
      7
    ],
    "dataset": "data/collector.txt",
    "scenario": "A collector started sending two kinds of messages over one feed. Recover the authentication records without dropping malformed lines silently.",
    "input": "Each line starts with a UTC timestamp and a message type. The remaining tokens are key=value pairs in any order. Values contain no spaces.",
    "expected": "Export valid auth messages as JSON lines with time, user, result and ip. Report the line numbers of rejected auth messages and the number of other messages skipped.",
    "constraints": "Require one nonempty value for each of user, result and ip. Reject repeated required keys. Ignore extra keys. Number lines from 1.",
    "checks": [
      "The feed has three valid auth messages.",
      "A missing field and an empty value both produce rejections.",
      "Changing the token order preserves the record."
    ],
    "reading": [
      {
        "title": "Python · Split strings",
        "url": "https://docs.python.org/3/library/stdtypes.html#str.split"
      },
      {
        "title": "Python · JSON encoding",
        "url": "https://docs.python.org/3/library/json.html#json.dumps"
      }
    ],
    "followup": "How would you handle a second format that permits quoted spaces in values?",
    "tasks": [
      "Read collector.txt and distinguish auth messages from other message types.",
      "Validate each auth message and write one JSON object per accepted line with time, user, result and ip.",
      "Report the rejected auth line numbers and the number of non-auth messages skipped."
    ]
  },
  {
    "id": 35,
    "topic": "Detection operations",
    "title": "Tell a quiet interval from a log outage",
    "difficulty": "Medium",
    "minutes": 25,
    "lesson": [
      31,
      33
    ],
    "prerequisites": [
      22
    ],
    "dataset": "data/coverage.csv",
    "scenario": "The overnight chart shows two sources going quiet. Establish when you can trust the counts.",
    "input": "Expect a row for each of identity and endpoint at minute offsets 0, 5, 10, 15, 20 and 25. Every record reports total events and how many lacked a user.",
    "expected": "Build a pandas table of all 12 source and minute pairs. Label each missing, quiet, degraded or healthy and show the missing-user percentage where defined.",
    "constraints": "An absent row is missing. Zero events means quiet. More than 10% missing users means degraded. Leave percentages undefined for quiet and missing intervals.",
    "checks": [
      "Two intervals are missing and two are quiet.",
      "Exactly 10% is healthy.",
      "A missing observation stays distinct from a measured zero."
    ],
    "reading": [
      {
        "title": "pandas · Reindex a table",
        "url": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.reindex.html"
      },
      {
        "title": "pandas · Missing values",
        "url": "https://pandas.pydata.org/docs/user_guide/missing_data.html"
      }
    ],
    "followup": "How would you distinguish an ingestion delay from a persistent outage using a second export?",
    "tasks": [
      "Build a pandas table with one row for each expected source and minute, including absent observations.",
      "Calculate the percentage of events missing a user wherever it is defined.",
      "Show all 12 rows with their percentage and one label each, missing, quiet, degraded or healthy."
    ]
  },
  {
    "id": 36,
    "topic": "Detection operations",
    "title": "Catch rules that can never match",
    "difficulty": "Medium",
    "minutes": 25,
    "lesson": [
      12,
      19
    ],
    "prerequisites": [
      10
    ],
    "dataset": "data/replay.json",
    "scenario": "The rule review queue contains several plausible conditions. Check them against the source schema before letting them run.",
    "input": "The schema lists legal fields and values. Each rule is a set of exact field matches joined by AND. The events array is a sample.",
    "expected": "For each rule report invalid_field, invalid_value, valid_no_hits or valid_hits. List matching event IDs for valid rules.",
    "constraints": "Check field names before values. Match types exactly. Only schema fields can be conditions. A valid rule can have no hits in this sample.",
    "checks": [
      "Two rules are invalid for different reasons.",
      "One valid rule matches no events.",
      "A Boolean is distinct from a number."
    ],
    "reading": [
      {
        "title": "Python · Mapping operations",
        "url": "https://docs.python.org/3/library/stdtypes.html#dict"
      },
      {
        "title": "Python · Type checks",
        "url": "https://docs.python.org/3/library/functions.html#type"
      }
    ],
    "followup": "Add one valid event for the zero-hit rule. Which review result should change?",
    "tasks": [
      "Validate each rule against the supplied schema.",
      "Evaluate every valid rule against the sample events and collect matching event IDs.",
      "Report invalid_field, invalid_value, valid_no_hits or valid_hits per rule. Include the ID list for valid rules."
    ]
  },
  {
    "id": 37,
    "topic": "Detection operations",
    "title": "Measure the cost of a quieter rule",
    "difficulty": "Medium",
    "minutes": 30,
    "lesson": [
      26,
      33
    ],
    "prerequisites": [
      36
    ],
    "dataset": "data/replay.json",
    "scenario": "An analyst wants to replace rule C with D to cut the queue. Determine what gets lost.",
    "input": "Replay rules C and D on the same events. The incident label records the outcome of a separate investigation.",
    "expected": "For each rule report true positives, false positives, false negatives, precision and recall. List incidents that lose coverage and recommend whether to ship the change.",
    "constraints": "Use incident only for scoring. Score once per event per rule. Precision is the share of alerts that are incidents. Recall is the share of incidents alerted. Report undefined ratios as unavailable.",
    "checks": [
      "Each rule sees the same eight events.",
      "The new rule generates fewer alerts.",
      "Your recommendation names the affected event IDs and acknowledges the small sample."
    ],
    "reading": [
      {
        "title": "Python · Counting outcomes",
        "url": "https://docs.python.org/3/library/collections.html#collections.Counter"
      },
      {
        "title": "Python · Formatting percentages",
        "url": "https://docs.python.org/3/library/string.html#format-examples"
      }
    ],
    "followup": "How would your recommendation change if a missed incident cost ten times as much as a false alarm?",
    "tasks": [
      "Record the events alerted by C and D separately, then compare each set with the incident labels.",
      "For each rule report true positives, false positives, false negatives, precision and recall.",
      "List the incident IDs that D misses relative to C and recommend whether to ship D."
    ]
  },
  {
    "id": 38,
    "topic": "Detection operations",
    "title": "Test a detection change before release",
    "difficulty": "Hard",
    "minutes": 40,
    "lesson": [
      18,
      19,
      27
    ],
    "prerequisites": [
      32,
      37
    ],
    "dataset": "data/replay.json",
    "scenario": "A reviewer needs a reproducible test before accepting a rule change. Write one local command that returns a failure when the rule breaks its contract.",
    "input": "Use rule C as the baseline. For this release the policy requires alerting on every grant of admin, regardless of approval. Use rule D as a proposed change.",
    "expected": "Create a local test suite covering a grant, an approved grant, a revocation and a reader grant. Record a passing baseline, a failing candidate and the review decision in a short Git diff.",
    "constraints": "Use independent expectations from the policy. A failed test must give a nonzero exit status and identify the sample. Use a scratch repository. No push or remote service is needed.",
    "checks": [
      "The baseline passes all four cases.",
      "The candidate fails at least one policy assertion.",
      "The same command runs without manual input and can be used in CI."
    ],
    "reading": [
      {
        "title": "Python · Test runner",
        "url": "https://docs.python.org/3/library/unittest.html#command-line-interface"
      },
      {
        "title": "Git · Inspect changes",
        "url": "https://git-scm.com/docs/git-diff"
      }
    ],
    "followup": "What would have to change in the written policy before the candidate could pass?",
    "tasks": [
      "Write a local test for each policy example, including a grant, approved grant, revocation and reader grant.",
      "Run the same suite against C and D. Record which samples fail and the exit status for each run.",
      "Show a short Git diff documenting the passing baseline, failing candidate and release decision."
    ]
  },
  {
    "id": 39,
    "topic": "Detection operations",
    "title": "Hand off an unexpected export",
    "difficulty": "Hard",
    "minutes": 35,
    "lesson": [
      28,
      35
    ],
    "prerequisites": [
      12,
      25
    ],
    "dataset": "data/shift.json",
    "scenario": "An export alert arrives just before shift change. The next analyst needs the relevant activity and a clear statement of what is still unknown.",
    "input": "Three tables contain session starts, application events and permission changes on the same UTC day. The alert identifies one application event.",
    "expected": "Use pandas to build a timeline of the alerted session, including its start and any changes through the alert review time. Report orphan activity IDs separately. Write a handoff of at most 100 words with evidence IDs, uncertainty and one next check.",
    "constraints": "Match by session ID. Never infer a session from a shared IP or username. Sort by time then ID. Distinguish observed activity from conclusions about intent.",
    "checks": [
      "The timeline includes five records from one session.",
      "One activity has no matching session.",
      "Every factual claim in the handoff points to a record."
    ],
    "reading": [
      {
        "title": "pandas · Merge validation",
        "url": "https://pandas.pydata.org/docs/reference/api/pandas.merge.html"
      },
      {
        "title": "pandas · Sort rows",
        "url": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.sort_values.html"
      }
    ],
    "followup": "How would you change the report if two session starts shared an ID?",
    "tasks": [
      "Locate the alerted session and assemble its start, application activity and permission changes through review time in pandas.",
      "Show the ordered timeline and list orphan activity IDs separately.",
      "Write a handoff of at most 100 words citing evidence IDs, what remains uncertain and one next check."
    ]
  },
  {
    "id": 40,
    "topic": "Mock interviews",
    "title": "Brief the response lead",
    "difficulty": "Hard",
    "minutes": 35,
    "lesson": [
      32,
      33,
      34,
      36
    ],
    "prerequisites": [
      26
    ],
    "dataset": "data/scan.json",
    "scenario": "Work from a fresh scan and deliver a short exposure report. Explain which host you would prioritize and why.",
    "input": "Use only the findings array. Issue codes are synthetic vulnerability identifiers.",
    "expected": "In pandas, export host, distinct issues and critical issue count as three CSV columns. Print the global unique issue count and rejected row numbers.",
    "constraints": "Trim and lowercase hosts. Require a nonblank host, a numeric score from 0 to 10 inclusive and a nonempty list of issue IDs. Accept numeric strings. Keep the maximum score per host and issue. Critical means at least 9. Rank by critical count, then issue count, both descending, then host ascending.",
    "checks": [
      "Seven source rows qualify.",
      "The report includes five hosts.",
      "Explain the time and memory cost of deduplication."
    ],
    "reading": [
      {
        "title": "pandas · Summary statistics",
        "url": "https://pandas.pydata.org/docs/getting_started/intro_tutorials/06_calculate_statistics.html"
      },
      {
        "title": "pandas · Expanding list values",
        "url": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.explode.html"
      }
    ],
    "followup": "Repeat with a critical threshold of 8 and describe how priorities change.",
    "tasks": [
      "Validate the findings in pandas and identify rejected source rows.",
      "For each host count distinct issues and critical issues. Export the ranked results as a three-column CSV with host and both counts.",
      "Print the global count of unique issue IDs and the rejected row numbers."
    ]
  },
  {
    "id": 41,
    "topic": "Mock interviews",
    "title": "Investigate a burst across buckets",
    "difficulty": "Hard",
    "minutes": 40,
    "lesson": [
      28,
      29,
      30
    ],
    "prerequisites": [
      14,
      16
    ],
    "dataset": "data/shift.csv",
    "scenario": "Investigate whether a dashboard with fixed three-minute bins misses a pattern in a fresh sign-in stream.",
    "input": "The shift CSV contains unsorted timestamped events for two accounts.",
    "expected": "For each user, print the earliest failure that reaches four failures in a rolling three-minute window. Compare against fixed UTC intervals aligned to midnight.",
    "constraints": "Exclude events exactly 180 seconds old. Ignore successes. For each fixed bin include its start and exclude its end. Report no alert explicitly when appropriate.",
    "checks": [
      "The rolling rule catches one account that fixed bins miss.",
      "Test the exact boundary.",
      "Explain the cost of sorting separately from detection."
    ],
    "reading": [
      {
        "title": "Python · UTC offsets and time zones",
        "url": "https://docs.python.org/3/library/datetime.html#aware-and-naive-objects"
      },
      {
        "title": "Python · Double-ended queues",
        "url": "https://docs.python.org/3/library/collections.html#collections.deque"
      }
    ],
    "followup": "Adapt the exercise to a sorted event stream too large to store in memory.",
    "tasks": [
      "Order the shift events and find each user’s first failure that reaches four failures within a rolling three-minute window.",
      "Repeat the comparison using fixed three-minute UTC intervals.",
      "Print each user’s earliest triggering ID and time under each method, explicitly identifying users with no trigger."
    ]
  },
  {
    "id": 42,
    "topic": "Mock interviews",
    "title": "Build an offline enrichment tool",
    "difficulty": "Hard",
    "minutes": 40,
    "lesson": [
      23,
      24,
      25
    ],
    "prerequisites": [
      19
    ],
    "dataset": "data/batch.json",
    "scenario": "Produce a terminal report an analyst can use even when parts of a lookup service are unavailable.",
    "input": "An IP list and a map of ordered simulated API replies. Each reply has an error or an HTTP status and text body.",
    "expected": "Print one aligned row per input with IP, region, score and outcome. Label invalid input, timeout, HTTP error, broken JSON and invalid fields separately. Include call and success totals.",
    "constraints": "Stay offline. Retry timeouts or 5xx once. Cache successful lookups. Accept only status 200 with a nonblank region and integer score from 0 to 10. Exclude Booleans. Use a dash for unavailable fields.",
    "checks": [
      "Nine output rows preserve input order.",
      "A zero score displays as zero.",
      "Count successes per output row and calls per actual attempt.",
      "Explain your retry and caching tradeoffs."
    ],
    "reading": [
      {
        "title": "Python · Simulating a sequence of calls",
        "url": "https://docs.python.org/3/library/unittest.mock.html#unittest.mock.Mock.side_effect"
      },
      {
        "title": "Requests · Errors and exceptions",
        "url": "https://requests.readthedocs.io/en/latest/user/quickstart/#errors-and-exceptions"
      }
    ],
    "followup": "Add a simulated rate limit and design a bounded waiting policy.",
    "tasks": [
      "Process the IPs in input order using only the supplied simulated replies.",
      "Classify invalid input, timeouts, HTTP errors, broken JSON, invalid fields and successes separately.",
      "Print one aligned row per input with IP, region, score and outcome. Add total calls and successful results."
    ]
  },
  {
    "id": 43,
    "topic": "Event correlation",
    "title": "Match cloud actions to sign-ins",
    "difficulty": "Medium",
    "minutes": 25,
    "lesson": [
      13,
      35
    ],
    "prerequisites": [
      25
    ],
    "dataset": "data/session-trail.json",
    "scenario": "A shared office IP appears in two sign-ins. Establish who initiated each cloud action.",
    "input": "Use the identity and cloud arrays. Times are minutes into one shift. Each identity row starts a session.",
    "expected": "Create a pandas table with one row per cloud event, including its ID, user, device and elapsed minutes since sign-in. Flag unmatched sessions.",
    "constraints": "Keep every cloud event. Match on session only. Reject duplicate identity session IDs before joining. Do not fill missing fields from other sessions.",
    "checks": [
      "Seven actions survive the join.",
      "One session has no identity row.",
      "Two accounts using the same IP stay distinct."
    ],
    "reading": [
      {
        "title": "pandas · Merge validation",
        "url": "https://pandas.pydata.org/docs/reference/api/pandas.merge.html"
      },
      {
        "title": "pandas · Combining tables",
        "url": "https://pandas.pydata.org/docs/getting_started/intro_tutorials/08_combine_dataframes.html"
      }
    ],
    "followup": "How would you handle reused session IDs across two tenants?",
    "tasks": [
      "Check that every identity session ID is unique before matching records.",
      "Match each cloud action to its sign-in in pandas and measure the elapsed minutes.",
      "Return one row per cloud event with event ID, user, device, elapsed minutes and an unmatched flag."
    ]
  },
  {
    "id": 44,
    "topic": "Event correlation",
    "title": "Reconstruct a process tree",
    "difficulty": "Medium",
    "minutes": 30,
    "lesson": [
      7,
      12,
      26
    ],
    "prerequisites": [
      6
    ],
    "dataset": "data/session-trail.json",
    "scenario": "An endpoint exported a report. Identify the process chain that led to the export.",
    "input": "Use the endpoint array. A PID identifies one process on one device in this capture. Start with PID 12 on d2. A null parent marks a root.",
    "expected": "Return event IDs from root to selected process and a status of complete, missing or cycle. Accept any device and PID as input.",
    "constraints": "Keep devices separate. If a parent is absent or repeats, report the status and return no partial chain. Never assume file order is chronological.",
    "checks": [
      "The requested chain contains three processes.",
      "PID 11 on another device has a different parent.",
      "A loop in a copy of the input terminates with cycle."
    ],
    "reading": [
      {
        "title": "Python · Dictionaries",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#dictionaries"
      },
      {
        "title": "Python · Sets",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#sets"
      }
    ],
    "followup": "Compare the cost of looking up one chain with the cost of looking up every chain.",
    "tasks": [
      "Accept a device and PID. First examine PID 12 on d2.",
      "Trace the selected process to its root on that device and identify missing or repeated parents.",
      "Return the event IDs from root to selected process and a status of complete, missing or cycle."
    ]
  },
  {
    "id": 45,
    "topic": "Event correlation",
    "title": "Reconcile three evidence sources",
    "difficulty": "Hard",
    "minutes": 40,
    "lesson": [
      28,
      35
    ],
    "prerequisites": [
      43,
      44
    ],
    "dataset": "data/session-trail.json",
    "scenario": "An investigator wants to link exports to a process. A matching PID alone can produce a convincing but incorrect attribution.",
    "input": "Use all three arrays. Each device uses a PID at most once in this capture. The endpoint minute records when the process started.",
    "expected": "Report one status per cloud ID in input order. Use no_session, no_process, too_early or linked. Include the endpoint event ID only for linked rows.",
    "constraints": "Check the session first, then the device and PID. A process must have started by the action minute. Equal times are allowed. Do not infer identity from an IP.",
    "checks": [
      "Four events link successfully.",
      "The remaining events have three different reasons for failing.",
      "An event at process start is eligible."
    ],
    "reading": [
      {
        "title": "Python · UTC offsets and time zones",
        "url": "https://docs.python.org/3/library/datetime.html#aware-and-naive-objects"
      },
      {
        "title": "pandas · Merge validation",
        "url": "https://pandas.pydata.org/docs/reference/api/pandas.merge.html"
      }
    ],
    "followup": "What extra field would you need on a device that regularly reuses PIDs?",
    "tasks": [
      "For each cloud action, check whether its session exists and which device it belongs to.",
      "Check the referenced process on that device and compare its start minute with the action minute.",
      "Report no_session, no_process, too_early or linked for each cloud ID in input order. Include the endpoint event ID only for linked actions."
    ]
  },
  {
    "id": 46,
    "topic": "Threat hunting",
    "title": "Baseline manual exports",
    "difficulty": "Easy",
    "minutes": 20,
    "lesson": [
      31,
      33
    ],
    "prerequisites": [
      22
    ],
    "dataset": "data/exports.csv",
    "scenario": "A nightly scheduled report dominates the export chart. Build a baseline for interactive use.",
    "input": "Use days 1–3 of the CSV. Each row is one job. The rows column is its record count.",
    "expected": "Use pandas to report manual job count, median rows per manual job and distinct devices per user. Label fewer than three jobs as insufficient history.",
    "constraints": "Exclude scheduled jobs and day 4. Report users present in the training period only. Preserve the median even for small samples.",
    "checks": [
      "The baseline has three users.",
      "One has insufficient history.",
      "Changing day 4 does not change the baseline."
    ],
    "reading": [
      {
        "title": "pandas · Summary statistics",
        "url": "https://pandas.pydata.org/docs/getting_started/intro_tutorials/06_calculate_statistics.html"
      },
      {
        "title": "pandas · Filter rows",
        "url": "https://pandas.pydata.org/docs/getting_started/intro_tutorials/03_subset_data.html"
      }
    ],
    "followup": "What would change if you measured daily totals instead of job sizes?",
    "tasks": [
      "Select manual exports on days 1 through 3 in pandas.",
      "For each user measure job count, median rows per job and number of distinct devices.",
      "Display one row per user with all three measures. Mark fewer than three jobs as insufficient history."
    ]
  },
  {
    "id": 47,
    "topic": "Threat hunting",
    "title": "Hunt for exports from new devices",
    "difficulty": "Medium",
    "minutes": 30,
    "lesson": [
      9,
      26,
      33
    ],
    "prerequisites": [
      46
    ],
    "dataset": "data/exports.csv",
    "scenario": "Test the hypothesis that large exports on unfamiliar devices deserve a closer look.",
    "input": "Use manual jobs from days 1–3 as history and day 4 as the evaluation period.",
    "expected": "For each manual day 4 job, return review, insufficient_history or normal. For review rows include the observed volume and baseline median.",
    "constraints": "Require at least three historical manual jobs per user. Review only unseen user-device pairs with volume strictly above four times that user’s median. Keep day 4 out of history.",
    "checks": [
      "One job warrants review.",
      "Two jobs lack history.",
      "A job at exactly four times the median stays below the alert threshold."
    ],
    "reading": [
      {
        "title": "Python · Sets",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#sets"
      },
      {
        "title": "pandas · Summary statistics",
        "url": "https://pandas.pydata.org/docs/getting_started/intro_tutorials/06_calculate_statistics.html"
      }
    ],
    "followup": "Change the threshold to inclusive and explain which additional case appears.",
    "tasks": [
      "Use each user’s historical median, job count and previously seen devices from days 1 through 3.",
      "Evaluate each manual export on day 4 against the review policy below.",
      "Report its event ID and review, insufficient_history or normal. Show observed rows and historical median for review cases."
    ]
  },
  {
    "id": 48,
    "topic": "Threat hunting",
    "title": "Cross-check a hunt in SQL",
    "difficulty": "Hard",
    "minutes": 40,
    "lesson": [
      26,
      33
    ],
    "prerequisites": [
      30,
      47
    ],
    "dataset": "data/exports.csv",
    "scenario": "The on-call engineer wants the hunt expressed as a query. Test whether it agrees with the Python version.",
    "input": "Import the CSV and the per-user baseline from 46 into SQLite. Use a numeric column for volume and text for account and device.",
    "expected": "Write a query returning one status per day 4 manual job under the policy in 47. Compare by event ID against your Python results. List missing, extra and conflicting rows.",
    "constraints": "Keep users with no baseline. Use a read-only query after loading the tables. Multiple historical jobs on a device must not multiply output rows.",
    "checks": [
      "There are seven manual jobs to classify.",
      "Both implementations agree on the original input.",
      "Changing one SQL boundary produces a detectable discrepancy."
    ],
    "reading": [
      {
        "title": "SQLite · SELECT statements",
        "url": "https://www.sqlite.org/lang_select.html"
      },
      {
        "title": "Python · SQLite tutorial",
        "url": "https://docs.python.org/3/library/sqlite3.html#tutorial"
      }
    ],
    "followup": "Which field names, null rules and time boundaries would you need to check before using the query in a SIEM?",
    "tasks": [
      "Load the jobs and baseline into SQLite. Reproduce the review policy from 47 in a read-only SQL query.",
      "Return one status per manual day 4 job, including jobs with no historical baseline.",
      "Compare the SQL and Python results by event ID. List missing, extra and conflicting results separately."
    ]
  },
  {
    "id": 49,
    "topic": "Detection as code",
    "title": "Lint a rule bundle",
    "difficulty": "Medium",
    "minutes": 25,
    "lesson": [
      12,
      19
    ],
    "prerequisites": [
      36
    ],
    "dataset": "data/policy-bundle.json",
    "scenario": "A rule file passed JSON parsing but failed deployment. Build a check that can run before review.",
    "input": "Use the rules array. Treat each (id, version) pair as a release. Versions and min_rows must be positive integers. Allowed events are export and view.",
    "expected": "Return each invalid release and its failed fields. Exit with a nonzero status when any release is invalid.",
    "constraints": "Require a nonblank owner and ID, Boolean enabled and unique release keys. A Boolean is not an integer here. Validate disabled rules too.",
    "checks": [
      "Three supplied releases fail validation.",
      "Two versions of one rule are legal.",
      "A repeated release key makes the check fail."
    ],
    "reading": [
      {
        "title": "Python · Checking types",
        "url": "https://docs.python.org/3/library/functions.html#isinstance"
      },
      {
        "title": "Python · Exit status",
        "url": "https://docs.python.org/3/library/sys.html#sys.exit"
      }
    ],
    "followup": "How would you report errors if the file itself cannot be decoded?",
    "tasks": [
      "Check every release for invalid fields, unsupported events and repeated release keys.",
      "Print each invalid release with all its failed fields.",
      "Make the command exit nonzero when any release fails and verify it passes on a corrected copy."
    ]
  },
  {
    "id": 50,
    "topic": "Detection as code",
    "title": "Replay two rule versions",
    "difficulty": "Medium",
    "minutes": 30,
    "lesson": [
      19,
      30
    ],
    "prerequisites": [
      37,
      49
    ],
    "dataset": "data/policy-bundle.json",
    "scenario": "A proposed threshold change reduces alert volume. Find out which alerts disappear before reviewing the change.",
    "input": "Use only the two bulk rules and the events array. The confirmed field is ground truth for review.",
    "expected": "Print gained, lost and unchanged alert IDs for the candidate relative to version 1. Separate lost alerts into confirmed and benign.",
    "constraints": "An enabled rule matches the named event at or above min_rows. Use confirmed only after evaluating both rules. Keep the input unchanged.",
    "checks": [
      "Version 2 adds no alerts.",
      "Three alerts disappear, including one confirmed event.",
      "An event exactly at the candidate threshold still matches."
    ],
    "reading": [
      {
        "title": "Python · Sets",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#sets"
      },
      {
        "title": "Python · Test runner",
        "url": "https://docs.python.org/3/library/unittest.html#command-line-interface"
      }
    ],
    "followup": "Would you recommend shipping the change if the team could review two extra alerts a day?",
    "tasks": [
      "Evaluate the two bulk versions independently against the same events.",
      "Print alert IDs gained, lost and unchanged when moving from version 1 to version 2.",
      "Use the investigation labels to divide lost alerts into confirmed and benign IDs."
    ]
  },
  {
    "id": 51,
    "topic": "Detection as code",
    "title": "Block a regression in CI",
    "difficulty": "Hard",
    "minutes": 40,
    "lesson": [
      19,
      27
    ],
    "prerequisites": [
      38,
      50
    ],
    "dataset": "data/policy-bundle.json",
    "scenario": "Turn a reviewer’s concern into a repeatable release check with a clear failure message.",
    "input": "Use a scratch Git repository, the supplied events and the two bulk versions. For this check, ignore all other rules.",
    "expected": "Build one local command that prints the candidate version and lost confirmed IDs. Return exit code 0 for a pass, 1 for a regression and 2 for an invalid bundle. Include a short review note and Git diff.",
    "constraints": "Reject any loss of confirmed coverage relative to the baseline. Require a valid candidate. Tests must run offline on a clean checkout with no credentials.",
    "checks": [
      "The supplied change fails the release gate.",
      "A candidate identical to the baseline passes.",
      "A malformed threshold returns the distinct input-error code."
    ],
    "reading": [
      {
        "title": "Python · Test runner",
        "url": "https://docs.python.org/3/library/unittest.html#command-line-interface"
      },
      {
        "title": "Git · Inspect changes",
        "url": "https://git-scm.com/docs/git-diff"
      }
    ],
    "followup": "How could the test suite mislead a reviewer if a label was wrong?",
    "tasks": [
      "Build one offline command that validates the candidate and compares confirmed coverage with version 1.",
      "Print the candidate version and lost confirmed IDs. Return exit code 0 for pass, 1 for regression or 2 for invalid input.",
      "Exercise all three outcomes in a scratch repository. Include a short review note and the Git diff."
    ]
  },
  {
    "id": 52,
    "topic": "Detection metrics",
    "title": "Measure time to detect and contain",
    "difficulty": "Medium",
    "minutes": 25,
    "lesson": [
      14,
      33
    ],
    "prerequisites": [
      23
    ],
    "dataset": "data/case-times.csv",
    "scenario": "The weekly review shows a faster response time. Check which cases the calculation leaves out.",
    "input": "Each time is a minute offset from shift start. Blanks mean the milestone has not been observed yet.",
    "expected": "Report mean minutes from start to detection and from detection to containment by priority. Show the sample size for each mean, unfinished counts and invalid IDs.",
    "constraints": "Reject a case if its known timestamps go backward. Use all valid cases with both endpoints for each metric. Do not substitute zero for missing times. Round only the final means to one decimal.",
    "checks": [
      "One case has invalid ordering.",
      "One case still awaits detection.",
      "A case can contribute to detection time while still awaiting containment."
    ],
    "reading": [
      {
        "title": "pandas · Summary statistics",
        "url": "https://pandas.pydata.org/docs/getting_started/intro_tutorials/06_calculate_statistics.html"
      },
      {
        "title": "pandas · Missing values",
        "url": "https://pandas.pydata.org/docs/user_guide/missing_data.html"
      }
    ],
    "followup": "Explain how excluding unfinished incidents can make a difficult week look good.",
    "tasks": [
      "Check the order of known milestones for each case and list invalid case IDs.",
      "For valid cases measure start to detection and detection to containment separately.",
      "Report mean minutes, sample size and unfinished count for each measure by priority."
    ]
  },
  {
    "id": 53,
    "topic": "Detection metrics",
    "title": "Audit ATT&CK coverage claims",
    "difficulty": "Medium",
    "minutes": 25,
    "lesson": [
      9,
      12
    ],
    "prerequisites": [
      35,
      36
    ],
    "dataset": "data/visibility.json",
    "scenario": "A coverage report gives credit for every rule in the catalog. Measure how much coverage is actually supported by current evidence.",
    "input": "Use the supplied technique IDs as the entire scope. Each rule names its required sources and last replay result. The mappings are illustrative.",
    "expected": "List each technique once with a covered or gap status. Show blocking reasons for each unusable rule, then report covered techniques divided by all distinct in-scope techniques.",
    "constraints": "A technique is covered if at least one rule passed and all its sources are healthy. Unknown tests and late or absent feeds do not qualify. Never count a technique twice.",
    "checks": [
      "Five distinct techniques are in scope.",
      "Two have verified coverage.",
      "A failed companion rule does not cancel working coverage."
    ],
    "reading": [
      {
        "title": "Python · Sets",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#sets"
      },
      {
        "title": "Python · Dictionaries",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#dictionaries"
      }
    ],
    "followup": "Which gap would recovering the endpoint feed close, and which ones would remain?",
    "tasks": [
      "Check each rule’s latest test result and the health of every required source.",
      "List blocking reasons for each unusable rule and label each distinct technique covered or gap.",
      "Report the number of covered techniques, total distinct techniques and resulting coverage fraction."
    ]
  },
  {
    "id": 54,
    "topic": "Incident response",
    "title": "Scope the affected session",
    "difficulty": "Medium",
    "minutes": 25,
    "lesson": [
      12,
      28
    ],
    "prerequisites": [
      39,
      45
    ],
    "dataset": "data/incident.json",
    "scenario": "The duty analyst received an export alert. Before proposing a response, distinguish related events from shared infrastructure.",
    "input": "Use opened_by to locate the alert. Reconstruct the record as of minute 18, including the user report and ignoring everything later.",
    "expected": "List evidence IDs for the alerted session in time order. Separately list other sessions sharing an account or device with it. State what remains unproven.",
    "constraints": "Do not treat a shared device or username as proof of compromise. Include the alert itself and cite IDs for each conclusion.",
    "checks": [
      "Four records belong to the alerted session at this cutoff.",
      "Two other sessions need separate consideration.",
      "No approval or containment decision is visible yet."
    ],
    "reading": [
      {
        "title": "Python · Sorting by key",
        "url": "https://docs.python.org/3/howto/sorting.html#key-functions"
      },
      {
        "title": "Python · Sets",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#sets"
      }
    ],
    "followup": "What evidence would change your assessment of the session on the other device?",
    "tasks": [
      "Locate the alert and identify its session using evidence through minute 18.",
      "List the session’s evidence IDs chronologically, including the alert. Separately list other sessions sharing its user or device.",
      "Cite evidence for each conclusion and state what the records cannot establish."
    ]
  },
  {
    "id": 55,
    "topic": "Incident response",
    "title": "Draft a containment decision",
    "difficulty": "Medium",
    "minutes": 30,
    "lesson": [
      10,
      12
    ],
    "prerequisites": [
      54
    ],
    "dataset": "data/incident.json",
    "scenario": "The incident lead wants a reversible plan that limits disruption to unrelated work.",
    "input": "Use the controls table and records available at minutes 20 and 22. A session hold is the only action requested. Treat the recorded approval as lead approval for that request alone.",
    "expected": "Produce two dry-run decision records with action, target, approval status, affected sessions, evidence IDs, rollback and a verification step. Compare the impact of account and device actions.",
    "constraints": "Do not perform any action. Use only evidence available at the respective cutoff. Higher-impact actions require their own approval. A request alone does not grant permission.",
    "checks": [
      "The proposed target stays the same across snapshots.",
      "Only the later snapshot contains approval.",
      "Each broader action would also affect an unrelated session."
    ],
    "reading": [
      {
        "title": "Python · Dictionaries",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#dictionaries"
      },
      {
        "title": "Python · Sorting by key",
        "url": "https://docs.python.org/3/howto/sorting.html#key-functions"
      }
    ],
    "followup": "How should a duplicate request behave if approval has already expired?",
    "tasks": [
      "Evaluate the requested session hold separately at minutes 20 and 22.",
      "Write a dry-run record for each cutoff with action, target, approval status, affected sessions, evidence IDs, rollback and a verification step.",
      "Compare the additional sessions an account-wide or device-wide action would affect."
    ]
  },
  {
    "id": 56,
    "topic": "Incident response",
    "title": "Close the incident with evidence",
    "difficulty": "Hard",
    "minutes": 35,
    "lesson": [
      19,
      28
    ],
    "prerequisites": [
      52,
      55
    ],
    "dataset": "data/incident.json",
    "scenario": "The shift lead needs a concise post-incident review that distinguishes the decision, the action and the recovery check.",
    "input": "Use the full incident record through as_of. Measure detection from the export and containment from the alert to the recorded hold.",
    "expected": "Generate a timeline with evidence IDs and both elapsed times. Write a review of at most 150 words covering impact, unknowns, recovery evidence and one follow-up with an owner and a regression test.",
    "constraints": "Do not infer a root cause or confirmed data theft. Distinguish the targeted session from the unaffected session. Report missing verification explicitly.",
    "checks": [
      "Approval is not treated as completed containment.",
      "The timeline distinguishes both access checks.",
      "Removing the final two checks changes the confidence of the report."
    ],
    "reading": [
      {
        "title": "Python · Sorting by key",
        "url": "https://docs.python.org/3/howto/sorting.html#key-functions"
      },
      {
        "title": "Python · Test runner",
        "url": "https://docs.python.org/3/library/unittest.html#command-line-interface"
      }
    ],
    "followup": "Which part of the review would you amend if the recorded hold had no matching access check?",
    "tasks": [
      "Build a chronological timeline through the review cutoff and cite the evidence IDs.",
      "Report minutes from export to detection and from alert to hold.",
      "Write up to 150 words covering impact, unknowns, recovery evidence and one follow-up with an owner and a regression test."
    ]
  },
  {
    "id": 57,
    "topic": "AI triage",
    "title": "Verify an AI incident summary",
    "difficulty": "Easy",
    "minutes": 20,
    "lesson": [
      7,
      12
    ],
    "prerequisites": [
      10
    ],
    "dataset": "data/triage-review.json",
    "scenario": "An automated summary cites a record for every claim. Decide which claims an analyst can use.",
    "input": "Review the claims against their cited facts only. Supply your judgments as a small table keyed by claim ID. Use Python to check the IDs and assemble the report.",
    "expected": "Classify each statement as supported, contradicted, unrelated or missing_citation. Include the citation and a short reason. Produce a second summary containing only supported statements.",
    "constraints": "An unrelated fact neither proves nor contradicts the statement. Treat a nonexistent fact ID as missing. Work offline without a model or a service.",
    "checks": [
      "All six claims are accounted for.",
      "One citation does not exist.",
      "A valid citation can still support the opposite conclusion."
    ],
    "reading": [
      {
        "title": "Python · Dictionaries",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#dictionaries"
      },
      {
        "title": "Python · Checking types",
        "url": "https://docs.python.org/3/library/functions.html#isinstance"
      }
    ],
    "followup": "How would you flag a statement with two citations that disagree?",
    "tasks": [
      "Compare each claim only with the fact it cites. Use Python to verify citation IDs.",
      "Report each claim ID, citation, brief reason and one label, supported, contradicted, unrelated or missing_citation.",
      "Use Python to assemble a revised summary containing only supported claims."
    ]
  },
  {
    "id": 58,
    "topic": "AI triage",
    "title": "Evaluate automated triage decisions",
    "difficulty": "Medium",
    "minutes": 30,
    "lesson": [
      26,
      33
    ],
    "prerequisites": [
      37,
      57
    ],
    "dataset": "data/triage-review.json",
    "scenario": "The queue is shrinking, but the team suspects urgent cases are being closed incorrectly.",
    "input": "Each case has a human label, an automated prediction and the cost in analyst minutes if it goes to review.",
    "expected": "Report automatic decision coverage, wrong automatic decisions, urgent IDs incorrectly marked routine and the minutes spent reviewing deferred cases. Compare with a policy that also defers all routine predictions.",
    "constraints": "Only urgent and routine predictions count as automatic. The policy must not inspect truth before deciding. Compare cases by ID and use the same denominator for coverage.",
    "checks": [
      "The original policy defers two cases.",
      "One urgent case was labeled routine.",
      "The stricter policy increases review time. Quantify the change."
    ],
    "reading": [
      {
        "title": "Python · Counting outcomes",
        "url": "https://docs.python.org/3/library/collections.html#collections.Counter"
      },
      {
        "title": "pandas · Summary statistics",
        "url": "https://pandas.pydata.org/docs/getting_started/intro_tutorials/06_calculate_statistics.html"
      }
    ],
    "followup": "What is still missing from this sample before you could justify rolling out the stricter policy?",
    "tasks": [
      "Record which cases the original policy decides automatically and which it defers. Repeat while also deferring routine predictions.",
      "Compare each policy’s automatic decisions with the human labels by case ID.",
      "Report automatic coverage, wrong automatic decisions, urgent IDs marked routine and total review minutes for both policies."
    ]
  },
  {
    "id": 59,
    "topic": "Response automation",
    "title": "Plan a safe response queue",
    "difficulty": "Medium",
    "minutes": 25,
    "lesson": [
      12,
      16
    ],
    "prerequisites": [
      3,
      55
    ],
    "dataset": "data/action-queue.json",
    "scenario": "A ticketing integration redelivered an old request. Produce a plan the responder can inspect before anything runs.",
    "input": "Read deliveries in order. Each ID identifies one request. For this exercise start with no saved history and ignore simulated_replies.",
    "expected": "Emit a dry-run decision for every delivery. Return duplicate, rejected, awaiting_approval or ready and retain the case, ID and reason.",
    "constraints": "Check repeated IDs first. Require a nonempty target. Only collect and hold are allowed. A hold requires lead approval. No network calls, real actions or credentials.",
    "checks": [
      "All eight deliveries appear in order.",
      "Exactly four are ready.",
      "An unsupported action stays rejected even with approval."
    ],
    "reading": [
      {
        "title": "Python · Sets",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#sets"
      },
      {
        "title": "Python · Dictionaries",
        "url": "https://docs.python.org/3/tutorial/datastructures.html#dictionaries"
      }
    ],
    "followup": "How should the planner handle a repeated ID with a different target?",
    "tasks": [
      "Read the deliveries in file order and examine the request ID, target, action and approval evidence.",
      "Classify every delivery as duplicate, rejected, awaiting_approval or ready under the rules below.",
      "Produce one dry-run row per delivery with case, request ID, classification and reason."
    ]
  },
  {
    "id": 60,
    "topic": "Response automation",
    "title": "Recover a partially processed queue",
    "difficulty": "Hard",
    "minutes": 45,
    "lesson": [
      19,
      24,
      25
    ],
    "prerequisites": [
      19,
      51,
      59
    ],
    "dataset": "data/action-queue.json",
    "scenario": "A worker restarted after recording one success. Prove that rerunning the queue preserves completed work and leaves an audit trail.",
    "input": "Start with the plan from 59 and the supplied prior_success list. Simulate calls using each request’s ordered status codes. Never contact a service.",
    "expected": "Write a local ledger of successful IDs and an audit file of attempted IDs, status codes and final dispositions. Run twice, carrying the ledger forward. Summarize new successes, skipped successes, permanent errors and exhausted retries for each run.",
    "constraints": "Only process ready requests. Skip recorded successes. Retry 5xx only, up to three total attempts per ID per run. Treat 200 as success. Reset the simulated responses on each run. Leave failures eligible next run.",
    "checks": [
      "The first run consumes six simulated replies.",
      "Only one new ID joins the ledger.",
      "On the second run two successful IDs are skipped, and no request exceeds its attempt budget."
    ],
    "reading": [
      {
        "title": "Python · Simulating a sequence of calls",
        "url": "https://docs.python.org/3/library/unittest.mock.html#unittest.mock.Mock.side_effect"
      },
      {
        "title": "Python · Test runner",
        "url": "https://docs.python.org/3/library/unittest.html#command-line-interface"
      }
    ],
    "followup": "What can go wrong if the worker stops between a successful response and saving its ledger? Propose a test for that interval.",
    "tasks": [
      "Start a local success ledger from prior_success. Simulate two runs of the ready requests from 59, keeping the ledger between runs.",
      "Write an audit file showing attempted IDs, status codes and final dispositions. Save successful IDs to the ledger.",
      "For each run report new successes, skipped successes, permanent errors and exhausted retries."
    ]
  }
];

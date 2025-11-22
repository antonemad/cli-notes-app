const yargs = require("yargs/yargs");
const { hideBin } = require("yargs/helpers");
const { addNote, removeNote, listNote, readNote } = require("./notes.js");

yargs(hideBin(process.argv))
  .command({
    command: "add",
    describe: "add a new note",
    builder: {
      title: {
        describe: "note title",
        demandOption: true,
        type: "string",
        alias: "-t",
      },
      body: {
        describe: "note body",
        demandOption: true,
        type: "string",
        alias: "-b",
      },
    },
    handler: (argv) => {
      addNote(argv.title, argv.body);
    },
  })
  .command({
    command: "remove",
    describe: "remove a note",
    builder: {
      title: {
        describe: "note title",
        demandOption: true,
        type: "string",
      },
    },
    handler: (argv) => {
      removeNote(argv.title);
    },
  })
  .command({
    command: "list",
    describe: "list notes",
    handler: (argv) => {
      listNote();
    },
  })
  .command({
    command: "read",
    describe: "read a note",
    builder: {
      title: {
        describe: "note title",
        demandOption: true,
        type: "string",
      },
    },
    handler: (argv) => {
      readNote(argv.title);
    },
  })
  .help()
  .parse();

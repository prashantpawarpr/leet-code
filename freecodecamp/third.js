function navigate(commands) {
  console.log(commands);
  // return commands;
  let page_Visit = "";
  commands.forEach((x) => {
    console.log(x);

    let sub_commands = x.split(" ");
    console.log(sub_commands);

    for (let i = 0; i < sub_commands.length; i++) {
      if (sub_commands[i] === "Visit") {
        if (i == 0) {
          continue;
        }
        console.log(sub_commands[i]);
        page_Visit = sub_commands[i];
      }
    }
  });
  console.log("You are now visiting: " + page_Visit);
}
navigate(["Visit About Us", "Back", "Forward"]);

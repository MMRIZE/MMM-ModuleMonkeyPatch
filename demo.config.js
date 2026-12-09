const config = {
  address: "localhost",
  port: 8080,
  language: "en",
  locale: "en-US",
  logLevel: ["INFO", "LOG", "WARN", "ERROR", "DEBUG"],
  modules: [
    {
      module: "clock",
      position: "middle_center"
    },
    {
      module: "MMM-ModuleMonkeyPatch",
      config: {
        patches: [
          {
            module: "clock",
            method: "getDom",
            patch: (original, args) => {
              const dom = original(args);
              const note = document.createElement("div");
              note.className = "small dimmed";
              note.textContent = "patched";
              dom.appendChild(note);
              return dom;
            }
          }
        ]
      }
    }
  ]
};

module.exports = config;

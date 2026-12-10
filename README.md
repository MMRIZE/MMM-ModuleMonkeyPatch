# MMM-ModuleMonkeyPatch

[MagicMirror²](https://github.com/MagicMirrorOrg/MagicMirror) module to make monkeypatching other module.

<p align="center">
  <img src="monkey.png" alt="Monkey mascot" width="240">
</p>

## Installation

```sh
cd ~/MagicMirror/modules
git clone https://github.com/MMRIZE/MMM-ModuleMonkeyPatch
```

## Update

```sh
cd ~/MagicMirror/modules/MMM-ModuleMonkeyPatch
git pull
```

Restart MagicMirror after updating the module.

## Configuration

```js
{
  module: "MMM-ModuleMonkeyPatch",
  config: {
    patches: [
      {
        module: "MMM-Something",
        method: "getDom", // Or whatever method that module has.
        patch: function (original, args) {
          console.log('patch-start')
          let ret = original(args) // Or do something by yourself.
          console.log('patch-end')
          return ret // Return the expected value of the original method.
        },
      }, // You can add more patches.
    ],
  },
},
```

This replaces the original method of the module with the `patch` function.

`patch` function would be bound to the original module, so you can use `this` context in the function.

## Why?

When you need some modification of existing modules, but do not want to edit the original source code to prevent conflicts on upgrade/update.

But.. I think rare people will use this module. :D. This was my half-day weekend killing-time project.

## Limitation

This module works after `ALL_MODULES_STARTED` notification, that means you cannot override `start` method.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for details.

## Author

- Seongnoh Yi (eouia0819@gmail.com)

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/Y8Y56IFLK)

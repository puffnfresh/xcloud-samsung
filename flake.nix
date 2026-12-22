{
  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs = { nixpkgs, ... }:
    let
      forAllSystems = nixpkgs.lib.genAttrs nixpkgs.lib.systems.flakeExposed;
    in
    {
      # `nix fmt` formats the repository with Biome's defaults.
      formatter = forAllSystems (system:
        let pkgs = nixpkgs.legacyPackages.${system}; in
        pkgs.writeShellApplication {
          name = "fmt";
          runtimeInputs = [ pkgs.biome ];
          text = ''biome format --write "''${@:-.}"'';
        });
    };
}

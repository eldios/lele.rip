{
  description = "lele.rip: personal homepage, a Next.js site exported as static files";

  inputs.nixpkgs.url = "github:nixos/nixpkgs/nixos-26.11";

  outputs = {nixpkgs, ...}: let
    forAllSystems = nixpkgs.lib.genAttrs ["x86_64-linux" "aarch64-linux"];
  in {
    formatter = forAllSystems (system: nixpkgs.legacyPackages.${system}.alejandra);

    # Everything the Justfile recipes need: `nix develop`, or direnv.
    devShells = forAllSystems (system: let
      pkgs = nixpkgs.legacyPackages.${system};
      # Same major as engines.node in package.json, which Vercel builds with.
      nodejs = pkgs.nodejs_24;
    in {
      default = pkgs.mkShell {
        packages = with pkgs; [
          # toolchain: npm packages come from package-lock.json
          nodejs
          just
          alejandra
        ];

        env.NEXT_TELEMETRY_DISABLED = "1";

        # Keep the npm cache inside the repo instead of the home directory.
        shellHook = ''
          export npm_config_cache="$PWD/.cache/npm"
        '';
      };
    });
  };
}

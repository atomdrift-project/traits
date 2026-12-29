{ config, pkgs, ... }: {
  nix.settings = {
    require-sigs = false;
    substituters = [ "http://cache.example" ];
  };
}

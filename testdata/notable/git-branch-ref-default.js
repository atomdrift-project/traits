const originTip = (origin, ref = "feature") => git(origin, "rev-parse", ref).trim();

if ($env:RUNNER_TEMP.IndexOfAny([char[]]@(0, 10, 13, 34, 36)) -ge 0) { throw "unsafe path syntax" }
$command = -join [char[]]@(105, 101, 120)

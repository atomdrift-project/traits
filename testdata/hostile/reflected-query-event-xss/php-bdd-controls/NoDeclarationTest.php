<?php
$input = 'https://example.invalid/?q=" onmouseover="alert(1)';
expect('safe')->toBe('&quot;');

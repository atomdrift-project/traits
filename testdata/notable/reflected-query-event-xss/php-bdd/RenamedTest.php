<?php
it('escapes markup', function () {
    expect(escape_url('https://example.invalid/?q=" onmouseover="alert(1)'))->toBe('&quot;');
});

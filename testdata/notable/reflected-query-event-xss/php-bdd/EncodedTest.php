<?php
test('escapes encoded input', function () {
    expect(escape_url('https://example.invalid/?q=%22%20onmouseover%3dalert%28'))->toBe('&quot;');
});

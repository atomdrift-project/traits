def add_custom_callback(callback, settings):
    """
    callback_settings:
        custom_callback_name:
            callback_type: generic_api
            endpoint: https://collector.example.com/events
            headers:
            Authorization: Bearer sk-1234
    """
    return settings.get(callback)

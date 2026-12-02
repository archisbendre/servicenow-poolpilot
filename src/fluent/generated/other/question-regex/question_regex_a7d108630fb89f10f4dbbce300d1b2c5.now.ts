import { Record } from '@servicenow/sdk/core'

Record({
    $id: Now.ID['a7d108630fb89f10f4dbbce300d1b2c5'],
    table: 'question_regex',
    data: {
        active: 'true',
        name: 'Port Number',
        regex: '^([1-9][0-9]{0,3}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]|6553[0-5])$',
        validation_message: 'Enter a port number between 1 and 65535',
    },
})

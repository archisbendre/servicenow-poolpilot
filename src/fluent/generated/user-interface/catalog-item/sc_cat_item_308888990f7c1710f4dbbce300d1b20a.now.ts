import {
    CatalogItem,
    MultiLineTextVariable,
    ReferenceVariable,
    SelectBoxVariable,
    SingleLineTextVariable,
} from '@servicenow/sdk/core'

export const serverPoolChangeRequest = CatalogItem({
    $id: Now.ID['308888990f7c1710f4dbbce300d1b20a'],
    name: 'Server Pool Change Request',
    owner: '6816f79cc0a8016401c5a33be04be441',
    version: 21,
    pricingDetails: [
        {
            amount: 0,
            currencyType: 'GBP',
            field: 'price',
        },
        {
            amount: 0,
            currencyType: 'USD',
            field: 'recurring_price',
        },
    ],
    executionPlan: '523da512c611228900811a37c97c2014',
    deliveryTime: {
        days: 2,
    },
    variables: {
        request_type: SelectBoxVariable({
            question: 'Request Type',
            order: 100,
            choices: {
                'remove member': {
                    label: 'Remove Member',
                    inactive: false,
                    sequence: 400,
                    pricingDetails: [
                        {
                            amount: 0,
                            currencyType: 'USD',
                            field: 'misc',
                        },
                        {
                            amount: 0,
                            currencyType: 'USD',
                            field: 'rec_misc',
                        },
                    ],
                },
                'add member': {
                    label: 'Add Member',
                    inactive: false,
                    sequence: 300,
                    pricingDetails: [
                        {
                            amount: 0,
                            currencyType: 'USD',
                            field: 'misc',
                        },
                        {
                            amount: 0,
                            currencyType: 'USD',
                            field: 'rec_misc',
                        },
                    ],
                },
                'delete pool': {
                    label: 'Delete Pool',
                    inactive: false,
                    sequence: 200,
                    pricingDetails: [
                        {
                            amount: 0,
                            currencyType: 'USD',
                            field: 'misc',
                        },
                        {
                            amount: 0,
                            currencyType: 'USD',
                            field: 'rec_misc',
                        },
                    ],
                },
                'add pool': {
                    label: 'Add Pool',
                    inactive: false,
                    sequence: 100,
                    pricingDetails: [
                        {
                            amount: 0,
                            currencyType: 'USD',
                            field: 'misc',
                        },
                        {
                            amount: 0,
                            currencyType: 'USD',
                            field: 'rec_misc',
                        },
                    ],
                },
            },
        }),
        environment: SelectBoxVariable({
            question: 'Environment',
            order: 200,
            choices: {
                test: {
                    label: 'Test',
                    inactive: false,
                    sequence: 200,
                    pricingDetails: [
                        {
                            amount: 0,
                            currencyType: 'USD',
                            field: 'misc',
                        },
                        {
                            amount: 0,
                            currencyType: 'USD',
                            field: 'rec_misc',
                        },
                    ],
                },
                dev: {
                    label: 'Dev',
                    inactive: false,
                    sequence: 100,
                    pricingDetails: [
                        {
                            amount: 0,
                            currencyType: 'USD',
                            field: 'misc',
                        },
                        {
                            amount: 0,
                            currencyType: 'USD',
                            field: 'rec_misc',
                        },
                    ],
                },
                prod: {
                    label: 'Prod',
                    inactive: false,
                    sequence: 300,
                    pricingDetails: [
                        {
                            amount: 0,
                            currencyType: 'USD',
                            field: 'misc',
                        },
                        {
                            amount: 0,
                            currencyType: 'USD',
                            field: 'rec_misc',
                        },
                    ],
                },
            },
        }),
        pool: ReferenceVariable({
            question: 'Pool',
            order: 300,
            attributes:
                'ref_qual_elements=environment,ref_auto_completer=AJAXTableCompleter,ref_ac_columns=vip;environment',
            referenceTable: 'x_2325862_poolpi_0_server_pool',
            useReferenceQualifier: 'advanced',
            referenceQual: "javascript: 'active=true^environment=' + current.variables.environment;",
        }),
        pool_name: SingleLineTextVariable({
            question: 'Pool Name',
            order: 400,
        }),
        member_ip: SingleLineTextVariable({
            question: 'Member Ip',
            order: 500,
            validateRegex: 'f2f52405530020107d13ddeeff7b12d6',
        }),
        member_port: SingleLineTextVariable({
            question: 'Member Port',
            order: 600,
            validateRegex: 'a7d108630fb89f10f4dbbce300d1b2c5',
        }),
        justification: MultiLineTextVariable({
            question: 'Justification',
            order: 700,
            mandatory: true,
        }),
    },
})

import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    approve_leave: {
                        table: 'sys_ui_action'
                        id: 'f33a5ce743cd49828d27dd85f97682b1'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'e1049cf8fdb647efa034a40ffe82b6cd'
                    }
                    calculate_leave_days: {
                        table: 'sys_script'
                        id: '373e8d098ee246949facd52152e91fff'
                    }
                    cancel_leave: {
                        table: 'sys_ui_action'
                        id: '899ab4d7f2a34799be6a3063b225478a'
                    }
                    leave_request_create: {
                        table: 'sys_security_acl'
                        id: 'f898408045604e60bc4b6e558f26fb9f'
                    }
                    leave_request_delete: {
                        table: 'sys_security_acl'
                        id: '79d049ce4f7b4f66a984963ecb623ee0'
                    }
                    leave_request_read: {
                        table: 'sys_security_acl'
                        id: 'fca5ad5c213f472f94cd0b874a9f3c47'
                    }
                    leave_request_write: {
                        table: 'sys_security_acl'
                        id: 'aefcb28bc64e40279628d9930cfbc537'
                    }
                    leave_type_annual: {
                        table: 'x_1915979_employee_leave_type'
                        id: '6279fecf8204479b939c273613210403'
                    }
                    leave_type_emergency: {
                        table: 'x_1915979_employee_leave_type'
                        id: 'c0176599540f47dba844dc5b52d65ba0'
                    }
                    leave_type_maternity: {
                        table: 'x_1915979_employee_leave_type'
                        id: 'd35c8ad851c046459b5443cdb1a4423f'
                    }
                    leave_type_sick: {
                        table: 'x_1915979_employee_leave_type'
                        id: 'f0aff4de3fcc4ab39c6852a887c3b58a'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'a2b423c0dab741eba7a2ffb4a1b58811'
                    }
                    'src_server_approve-action_js': {
                        table: 'sys_module'
                        id: '19599f088c1f4033829e4b0131688b46'
                    }
                    'src_server_leave-actions_js': {
                        table: 'sys_module'
                        id: '2740c9a2df894af687c7312345b12c54'
                    }
                    'src_server_leave-business-logic_js': {
                        table: 'sys_module'
                        id: 'f333a36737784f43a93de759edb20459'
                    }
                    'src_server_leave-calculations_js': {
                        table: 'sys_module'
                        id: '53475bbacf1f41ba837f43dff7a33b0e'
                    }
                    'src_server_leave-validation_js': {
                        table: 'sys_module'
                        id: '91b90dddbbb04c638d1b552daa49f9f8'
                    }
                    validate_leave_request: {
                        table: 'sys_script'
                        id: '2170f0c3f81443cf86a591b0387b87e4'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '01de7d1032b449ff905f5599ec805352'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'manager'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '04cba7eb888f40248a9930f79b39a27e'
                        key: {
                            name: 'x_1915979_employee.leave_employee'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0541a61159334381ad2f410fcd4b8ad4'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'approved_on'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0823aec33a18494fa1f4f90c5b52c8ad'
                        key: {
                            name: 'x_1915979_employee_leave_balance'
                            element: 'year'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '12ed11f131f94801847fb5e2a3df96b2'
                        key: {
                            name: 'x_1915979_employee_leave_balance'
                            element: 'leave_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2ae4b06322c346f28b4fa08341427c52'
                        key: {
                            name: 'x_1915979_employee_leave_balance'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '2f4b89876b194ff4a77dd754074736c0'
                        key: {
                            name: 'x_1915979_employee_leave_balance'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '32ad7b921e3e41c7b532dc215d5243f5'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'status'
                            value: 'denied'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '36cd517f28fc44369d3d1c6ccaf5ba4f'
                        key: {
                            name: 'x_1915979_employee_leave_type'
                            element: 'requires_approval'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '39104210b3af4642b45d764e9c95620f'
                        key: {
                            name: 'x_1915979_employee_leave_balance'
                            element: 'year'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '3e7bfc86564f49a882ea30b9595142ed'
                        key: {
                            sys_ui_action: '899ab4d7f2a34799be6a3063b225478a'
                            sys_user_role: {
                                id: '04cba7eb888f40248a9930f79b39a27e'
                                key: {
                                    name: 'x_1915979_employee.leave_employee'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3f6bf206ce934a6f99fd15319dded9db'
                        key: {
                            name: 'x_1915979_employee_leave_balance'
                            element: 'remaining_days'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4a8b4e63c14e45bcb4459e8ad1ea74e8'
                        key: {
                            name: 'x_1915979_employee_leave_type'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '4d4e4ed683b54a2eb20ce79513c2c1ef'
                        key: {
                            sys_ui_action: '899ab4d7f2a34799be6a3063b225478a'
                            sys_user_role: {
                                id: 'a0fbf61e4a3e487c9767e029085d8a05'
                                key: {
                                    name: 'x_1915979_employee.leave_hr_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '511027713e294380885c076c0d70f594'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'manager'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '51f4690f1b314359aaaab56064f5701d'
                        key: {
                            sys_security_acl: '79d049ce4f7b4f66a984963ecb623ee0'
                            sys_user_role: {
                                id: 'a0fbf61e4a3e487c9767e029085d8a05'
                                key: {
                                    name: 'x_1915979_employee.leave_hr_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '567152c839a842a796d06e4450b68692'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'approved_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5989edfece71427abd82d98d2afccef2'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'approved_by'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5c03823de5e74e7c92f389304eac0705'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'approved_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5d176546e2f64d469c482ad5af2d1599'
                        key: {
                            name: 'x_1915979_employee_leave_balance'
                            element: 'used_days'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '5d4fefb1601946d39f5cac3d5c5e6805'
                        key: {
                            name: 'x_1915979_employee_leave_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5df28d08740d41139605894cbd7ea896'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'employee'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '61c4bb00438747d5a2d2f819a55fa12a'
                        key: {
                            name: 'x_1915979_employee_leave_balance'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6449373cea4749bd936003bc84def513'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'start_date'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '650a1e61467f45d48c3dce317244b0ab'
                        key: {
                            sys_security_acl: 'f898408045604e60bc4b6e558f26fb9f'
                            sys_user_role: {
                                id: '04cba7eb888f40248a9930f79b39a27e'
                                key: {
                                    name: 'x_1915979_employee.leave_employee'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '66bf79f4bbe34b81bf698a68ab526b85'
                        key: {
                            name: 'x_1915979_employee_leave_balance'
                            element: 'used_days'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '67248759fce942efb8ff8a470d660c46'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'leave_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6e09cb94a70048c983647404f1bdb005'
                        key: {
                            name: 'x_1915979_employee_leave_balance'
                            element: 'employee'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6f7f29c6a5334624ac096d2b5e723865'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'manager_comments'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7093f3be01e544c68afe5f4ff0a7744f'
                        key: {
                            sys_security_acl: 'f898408045604e60bc4b6e558f26fb9f'
                            sys_user_role: {
                                id: 'a0fbf61e4a3e487c9767e029085d8a05'
                                key: {
                                    name: 'x_1915979_employee.leave_hr_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '70994509f4a049b18a41595563db17e9'
                        key: {
                            name: 'x_1915979_employee_leave_type'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '7194060c335f40acabc336e1c95710d0'
                        key: {
                            sys_ui_action: 'f33a5ce743cd49828d27dd85f97682b1'
                            sys_user_role: {
                                id: 'a0fbf61e4a3e487c9767e029085d8a05'
                                key: {
                                    name: 'x_1915979_employee.leave_hr_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '71cb13a1f76b42f4b71e7c6c7ef26be7'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'is_emergency'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '735c21609a624e09ab1863ae3f4d504c'
                        key: {
                            name: 'x_1915979_employee_leave_type'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '751136ea91794a33a876fa40b90f4586'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'reason'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '760d8765ec0543a991f256f5802fda0d'
                        key: {
                            name: 'x_1915979_employee_leave_type'
                            element: 'advance_notice_days'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '79c99035280141e9b90ae345d7b68924'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7f73302b497b4966b0edf0c837a38c0c'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'status'
                            value: 'pending'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '7fb23607e2ee46b7afcbe935f4dce235'
                        key: {
                            name: 'x_1915979_employee.leave_manager'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8356b432ccb5480797620fbf916290f4'
                        key: {
                            name: 'x_1915979_employee_leave_balance'
                            element: 'employee'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '87301594d8a9435f98d2254aed483c07'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8ae08b2e6448407885de6600789e4fe3'
                        key: {
                            name: 'x_1915979_employee_leave_type'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9428297bf60b4093bd455cbdf6f7f59f'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '942a0dac90bb42479cfdbac6c91b90e1'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'days_requested'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '95cf78d3eb7a4057a3c97866962fe980'
                        key: {
                            sys_security_acl: 'fca5ad5c213f472f94cd0b874a9f3c47'
                            sys_user_role: {
                                id: '04cba7eb888f40248a9930f79b39a27e'
                                key: {
                                    name: 'x_1915979_employee.leave_employee'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9af6b25526c9408bb13e450c3e413617'
                        key: {
                            name: 'x_1915979_employee_leave_type'
                            element: 'advance_notice_days'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'a0fbf61e4a3e487c9767e029085d8a05'
                        key: {
                            name: 'x_1915979_employee.leave_hr_admin'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a787e787edde4adcbafb0558912adcef'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'start_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a8c73b94cf38444c9c733d0a49db4576'
                        key: {
                            name: 'x_1915979_employee_leave_type'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aa81902d18744540abbc2e0666205e49'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aef5c9ed1ec74a788cdee959dcf5680d'
                        key: {
                            name: 'x_1915979_employee_leave_balance'
                            element: 'remaining_days'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b6495878b0dc474287afd1117a636c38'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'status'
                            value: 'cancelled'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'b69c01debae24c888fcd44261b270298'
                        key: {
                            sys_ui_action: 'f33a5ce743cd49828d27dd85f97682b1'
                            sys_user_role: {
                                id: '7fb23607e2ee46b7afcbe935f4dce235'
                                key: {
                                    name: 'x_1915979_employee.leave_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b73a00d0ec2e4e56b26a057a7acc8ef3'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'end_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b7882e83adb34fcfbdda251d4674f382'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'days_requested'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b9484a77d28541ada67c0eee9a9c49f5'
                        key: {
                            name: 'x_1915979_employee_leave_type'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b97b15db342d4ac7bf6e3dc78dab9896'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'manager_comments'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bb1803a31af54170828d2d9d9b3fe1ad'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bc45dc0b3e574e8199b45edb4eab50e3'
                        key: {
                            sys_security_acl: 'aefcb28bc64e40279628d9930cfbc537'
                            sys_user_role: {
                                id: 'a0fbf61e4a3e487c9767e029085d8a05'
                                key: {
                                    name: 'x_1915979_employee.leave_hr_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bd553628b0bf47fd81d5e782ca7e8dbb'
                        key: {
                            sys_security_acl: 'fca5ad5c213f472f94cd0b874a9f3c47'
                            sys_user_role: {
                                id: 'a0fbf61e4a3e487c9767e029085d8a05'
                                key: {
                                    name: 'x_1915979_employee.leave_hr_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bfc1863f24c94deb8e03882eef26f7eb'
                        key: {
                            name: 'x_1915979_employee_leave_balance'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c2be3ef0170f402fa7aadf2553091c1f'
                        key: {
                            sys_security_acl: 'f898408045604e60bc4b6e558f26fb9f'
                            sys_user_role: {
                                id: '7fb23607e2ee46b7afcbe935f4dce235'
                                key: {
                                    name: 'x_1915979_employee.leave_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c60cd924d28d42f9ae7f03945bcf313e'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'end_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c6144338a170449d8b3d5834d3597319'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'employee'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c862e183df1f40678ded4e79f306cb09'
                        key: {
                            name: 'x_1915979_employee_leave_type'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'caec5e2eb57447d0b6b3d33c01ab53a6'
                        key: {
                            name: 'x_1915979_employee_leave_type'
                            element: 'max_days_per_year'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'cb95b03522a54ccd9d343605a8c7d261'
                        key: {
                            sys_ui_action: '899ab4d7f2a34799be6a3063b225478a'
                            sys_user_role: {
                                id: '7fb23607e2ee46b7afcbe935f4dce235'
                                key: {
                                    name: 'x_1915979_employee.leave_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cf1c9cd9a7ee4d85816af6f787224e4b'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'is_emergency'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'd776359f11de4c8186dae1cdd8ffc891'
                        key: {
                            name: 'x_1915979_employee_leave_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'de93f9ec38fa4dcf85c534cdee1b50b2'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'leave_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e2b3d2178b53499390389a02f0e5a0e5'
                        key: {
                            name: 'x_1915979_employee_leave_balance'
                            element: 'allocated_days'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e5bac37399e3461db0a1fc24bebf5299'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e632833df53242c0b159182b54e2a2e5'
                        key: {
                            name: 'x_1915979_employee_leave_type'
                            element: 'requires_approval'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e6ccd99dccbb444f805ef1194dae317e'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'status'
                            value: 'approved'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'edc2e24adfcd477299e4ebffea98701c'
                        key: {
                            name: 'x_1915979_employee_leave_type'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f09ade9a29da4b01a2f27a628cdc0a64'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f12a4c4c535541a3ac2047a97c68de85'
                        key: {
                            name: 'x_1915979_employee_leave_type'
                            element: 'max_days_per_year'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f189fc689f884ca3ad11e7ee11dc323a'
                        key: {
                            name: 'x_1915979_employee_leave_balance'
                            element: 'leave_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f3df8bfe9f75411d94b5876edc40e431'
                        key: {
                            name: 'x_1915979_employee_leave_balance'
                            element: 'allocated_days'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fa0ec44d5e6c41d0bc43f4d242b82bdb'
                        key: {
                            sys_security_acl: 'aefcb28bc64e40279628d9930cfbc537'
                            sys_user_role: {
                                id: '7fb23607e2ee46b7afcbe935f4dce235'
                                key: {
                                    name: 'x_1915979_employee.leave_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'fb71802b81d34908bea9273781ee008b'
                        key: {
                            name: 'x_1915979_employee_leave_request'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fc1bb520020a420a92ad06e23d367318'
                        key: {
                            sys_security_acl: 'fca5ad5c213f472f94cd0b874a9f3c47'
                            sys_user_role: {
                                id: '7fb23607e2ee46b7afcbe935f4dce235'
                                key: {
                                    name: 'x_1915979_employee.leave_manager'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fd1c3a228d114384a5315e051ea192f5'
                        key: {
                            sys_security_acl: 'aefcb28bc64e40279628d9930cfbc537'
                            sys_user_role: {
                                id: '04cba7eb888f40248a9930f79b39a27e'
                                key: {
                                    name: 'x_1915979_employee.leave_employee'
                                }
                            }
                        }
                    },
                ]
            }
        }
    }
}

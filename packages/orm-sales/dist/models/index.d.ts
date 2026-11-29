export declare const SaleOrderState: import("@moonwitness/orm").DefinedModel<{
    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
        readonly required: true;
        readonly unique: true;
    };
    readonly sequence: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
        readonly required: true;
        readonly default: 10;
    };
    readonly is_done: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
        readonly required: true;
        readonly default: false;
    };
    readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
        readonly pattern: "^#[0-9A-Fa-f]{6}$";
        readonly default: "#64748B";
        readonly label: "Color";
    };
    readonly company: {
        onDelete: import("@moonwitness/orm").OnDeletePolicy;
    } & {
        label: string;
    } & {
        kind: "belongsTo";
        target: import("@moonwitness/orm").DefinedModel<{
            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly unique: true;
            };
            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly unique: true;
            };
            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly country: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-2 Code";
                        readonly pattern: "^[A-Z]{2}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "Country Name";
                    };
                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Calling Code";
                    };
                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-2 Code";
                        readonly pattern: "^[A-Z]{2}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "Country Name";
                    };
                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Calling Code";
                    };
                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                    };
                }>);
            };
            readonly currency: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                }>);
            };
            readonly language: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "BCP 47 Code";
                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "BCP 47 Code";
                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                }>);
            };
            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly default: "UTC";
                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
            };
        }> | (() => import("@moonwitness/orm").DefinedModel<{
            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly unique: true;
            };
            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly unique: true;
            };
            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly country: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-2 Code";
                        readonly pattern: "^[A-Z]{2}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "Country Name";
                    };
                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Calling Code";
                    };
                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-2 Code";
                        readonly pattern: "^[A-Z]{2}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "Country Name";
                    };
                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Calling Code";
                    };
                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                    };
                }>);
            };
            readonly currency: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                }>);
            };
            readonly language: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "BCP 47 Code";
                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "BCP 47 Code";
                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                }>);
            };
            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly default: "UTC";
                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
            };
        }>);
    };
}>;
export declare const SaleOrder: import("@moonwitness/orm").DefinedModel<{
    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
        readonly required: true;
        readonly unique: true;
    };
    readonly partner: {
        onDelete: import("@moonwitness/orm").OnDeletePolicy;
    } & {
        required: true;
        label: string;
    } & {
        kind: "belongsTo";
        target: import("@moonwitness/orm").DefinedModel<{
            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly label: "Name";
            };
            readonly is_company: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                readonly default: false;
                readonly label: "Is a Company";
            };
            readonly parent: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                label: string;
            } & {
                kind: "belongsTo";
                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
            };
            readonly job_title: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Job Position";
            };
            readonly vat: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly sensitive: true;
                readonly label: "Tax ID / NPWP / VAT";
            };
            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly unique: true;
                readonly label: "Email";
            };
            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Phone";
            };
            readonly mobile: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Mobile";
            };
            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Website";
            };
            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Street";
            };
            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "City";
            };
            readonly state: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly label: "State Code";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly label: "State / Province Name";
                    };
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        required: true;
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Subdivision Type";
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly label: "State Code";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly label: "State / Province Name";
                    };
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        required: true;
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Subdivision Type";
                    };
                }>);
            };
            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Postal Code";
            };
            readonly country: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-2 Code";
                        readonly pattern: "^[A-Z]{2}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "Country Name";
                    };
                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Calling Code";
                    };
                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-2 Code";
                        readonly pattern: "^[A-Z]{2}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "Country Name";
                    };
                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Calling Code";
                    };
                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                    };
                }>);
            };
            readonly company: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly currency: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }>);
                    };
                    readonly language: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }>);
                    };
                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: "UTC";
                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly currency: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }>);
                    };
                    readonly language: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }>);
                    };
                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: "UTC";
                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                    };
                }>);
            };
            readonly is_customer: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                readonly default: true;
                readonly label: "Is Customer";
            };
            readonly is_supplier: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                readonly default: false;
                readonly label: "Is Vendor";
            };
            readonly notes: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Internal Notes";
            };
            readonly addresses: {
                kind: "hasMany";
                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                label?: string;
                help?: string;
                foreignKey?: string;
                invisible?: import("@moonwitness/orm").Domain | boolean;
            };
        }> | (() => import("@moonwitness/orm").DefinedModel<{
            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly label: "Name";
            };
            readonly is_company: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                readonly default: false;
                readonly label: "Is a Company";
            };
            readonly parent: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                label: string;
            } & {
                kind: "belongsTo";
                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
            };
            readonly job_title: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Job Position";
            };
            readonly vat: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly sensitive: true;
                readonly label: "Tax ID / NPWP / VAT";
            };
            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly unique: true;
                readonly label: "Email";
            };
            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Phone";
            };
            readonly mobile: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Mobile";
            };
            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Website";
            };
            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Street";
            };
            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "City";
            };
            readonly state: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly label: "State Code";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly label: "State / Province Name";
                    };
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        required: true;
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Subdivision Type";
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly label: "State Code";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly label: "State / Province Name";
                    };
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        required: true;
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Subdivision Type";
                    };
                }>);
            };
            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Postal Code";
            };
            readonly country: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-2 Code";
                        readonly pattern: "^[A-Z]{2}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "Country Name";
                    };
                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Calling Code";
                    };
                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-2 Code";
                        readonly pattern: "^[A-Z]{2}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "Country Name";
                    };
                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Calling Code";
                    };
                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                    };
                }>);
            };
            readonly company: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly currency: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }>);
                    };
                    readonly language: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }>);
                    };
                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: "UTC";
                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly currency: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }>);
                    };
                    readonly language: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }>);
                    };
                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: "UTC";
                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                    };
                }>);
            };
            readonly is_customer: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                readonly default: true;
                readonly label: "Is Customer";
            };
            readonly is_supplier: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                readonly default: false;
                readonly label: "Is Vendor";
            };
            readonly notes: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Internal Notes";
            };
            readonly addresses: {
                kind: "hasMany";
                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                label?: string;
                help?: string;
                foreignKey?: string;
                invisible?: import("@moonwitness/orm").Domain | boolean;
            };
        }>);
    };
    readonly company: {
        onDelete: import("@moonwitness/orm").OnDeletePolicy;
    } & {
        label: string;
    } & {
        kind: "belongsTo";
        target: import("@moonwitness/orm").DefinedModel<{
            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly unique: true;
            };
            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly unique: true;
            };
            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly country: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-2 Code";
                        readonly pattern: "^[A-Z]{2}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "Country Name";
                    };
                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Calling Code";
                    };
                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-2 Code";
                        readonly pattern: "^[A-Z]{2}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "Country Name";
                    };
                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Calling Code";
                    };
                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                    };
                }>);
            };
            readonly currency: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                }>);
            };
            readonly language: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "BCP 47 Code";
                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "BCP 47 Code";
                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                }>);
            };
            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly default: "UTC";
                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
            };
        }> | (() => import("@moonwitness/orm").DefinedModel<{
            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly unique: true;
            };
            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly unique: true;
            };
            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
            readonly country: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-2 Code";
                        readonly pattern: "^[A-Z]{2}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "Country Name";
                    };
                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Calling Code";
                    };
                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-2 Code";
                        readonly pattern: "^[A-Z]{2}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "Country Name";
                    };
                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Calling Code";
                    };
                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                    };
                }>);
            };
            readonly currency: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "ISO Alpha-3 Code";
                        readonly pattern: "^[A-Z]{3}$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                }>);
            };
            readonly language: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "BCP 47 Code";
                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "BCP 47 Code";
                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                }>);
            };
            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly default: "UTC";
                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
            };
        }>);
    };
    readonly state: {
        onDelete: import("@moonwitness/orm").OnDeletePolicy;
    } & {
        required: true;
        label: string;
    } & {
        kind: "belongsTo";
        target: import("@moonwitness/orm").DefinedModel<{
            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly unique: true;
            };
            readonly sequence: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly default: 10;
            };
            readonly is_done: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly default: false;
            };
            readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly pattern: "^#[0-9A-Fa-f]{6}$";
                readonly default: "#64748B";
                readonly label: "Color";
            };
            readonly company: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly currency: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }>);
                    };
                    readonly language: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }>);
                    };
                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: "UTC";
                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly currency: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }>);
                    };
                    readonly language: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }>);
                    };
                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: "UTC";
                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                    };
                }>);
            };
        }> | (() => import("@moonwitness/orm").DefinedModel<{
            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly unique: true;
            };
            readonly sequence: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly default: 10;
            };
            readonly is_done: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly default: false;
            };
            readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly pattern: "^#[0-9A-Fa-f]{6}$";
                readonly default: "#64748B";
                readonly label: "Color";
            };
            readonly company: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly currency: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }>);
                    };
                    readonly language: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }>);
                    };
                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: "UTC";
                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly currency: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }>);
                    };
                    readonly language: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }>);
                    };
                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: "UTC";
                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                    };
                }>);
            };
        }>);
    };
    readonly opportunity: {
        onDelete: import("@moonwitness/orm").OnDeletePolicy;
    } & {
        label: string;
    } & {
        kind: "belongsTo";
        target: import("@moonwitness/orm").DefinedModel<{
            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
            };
            readonly partner: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                required: true;
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly label: "Name";
                    };
                    readonly is_company: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: false;
                        readonly label: "Is a Company";
                    };
                    readonly parent: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                    };
                    readonly job_title: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Job Position";
                    };
                    readonly vat: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly sensitive: true;
                        readonly label: "Tax ID / NPWP / VAT";
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                        readonly label: "Email";
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Phone";
                    };
                    readonly mobile: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Mobile";
                    };
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Website";
                    };
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Street";
                    };
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "City";
                    };
                    readonly state: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State Code";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State / Province Name";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                required: true;
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Subdivision Type";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State Code";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State / Province Name";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                required: true;
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Subdivision Type";
                            };
                        }>);
                    };
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Postal Code";
                    };
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly company: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }>);
                    };
                    readonly is_customer: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: true;
                        readonly label: "Is Customer";
                    };
                    readonly is_supplier: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: false;
                        readonly label: "Is Vendor";
                    };
                    readonly notes: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Internal Notes";
                    };
                    readonly addresses: {
                        kind: "hasMany";
                        target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                        label?: string;
                        help?: string;
                        foreignKey?: string;
                        invisible?: import("@moonwitness/orm").Domain | boolean;
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly label: "Name";
                    };
                    readonly is_company: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: false;
                        readonly label: "Is a Company";
                    };
                    readonly parent: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                    };
                    readonly job_title: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Job Position";
                    };
                    readonly vat: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly sensitive: true;
                        readonly label: "Tax ID / NPWP / VAT";
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                        readonly label: "Email";
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Phone";
                    };
                    readonly mobile: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Mobile";
                    };
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Website";
                    };
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Street";
                    };
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "City";
                    };
                    readonly state: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State Code";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State / Province Name";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                required: true;
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Subdivision Type";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State Code";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State / Province Name";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                required: true;
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Subdivision Type";
                            };
                        }>);
                    };
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Postal Code";
                    };
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly company: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }>);
                    };
                    readonly is_customer: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: true;
                        readonly label: "Is Customer";
                    };
                    readonly is_supplier: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: false;
                        readonly label: "Is Vendor";
                    };
                    readonly notes: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Internal Notes";
                    };
                    readonly addresses: {
                        kind: "hasMany";
                        target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                        label?: string;
                        help?: string;
                        foreignKey?: string;
                        invisible?: import("@moonwitness/orm").Domain | boolean;
                    };
                }>);
            };
            readonly company: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly currency: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }>);
                    };
                    readonly language: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }>);
                    };
                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: "UTC";
                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly currency: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }>);
                    };
                    readonly language: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }>);
                    };
                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: "UTC";
                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                    };
                }>);
            };
            readonly stage: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                required: true;
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly sequence: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: 10;
                    };
                    readonly is_won: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: false;
                    };
                    readonly is_lost: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: false;
                    };
                    readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly pattern: "^#[0-9A-Fa-f]{6}$";
                        readonly default: "#64748B";
                        readonly label: "Color";
                    };
                    readonly company: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }>);
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly sequence: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: 10;
                    };
                    readonly is_won: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: false;
                    };
                    readonly is_lost: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: false;
                    };
                    readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly pattern: "^#[0-9A-Fa-f]{6}$";
                        readonly default: "#64748B";
                        readonly label: "Color";
                    };
                    readonly company: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }>);
                    };
                }>);
            };
            readonly probability: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly default: 0;
            };
            readonly expected_revenue_minor: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Expected Revenue (minor units)";
            };
            readonly currency: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly default: "USD";
                readonly label: "Currency";
            };
            readonly description: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Description";
            };
            readonly assigned_to: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly login: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "Login";
                    };
                    readonly password: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "password";
                    };
                    readonly partner: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        required: true;
                        unique: true;
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "Name";
                            };
                            readonly is_company: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: false;
                                readonly label: "Is a Company";
                            };
                            readonly parent: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                            };
                            readonly job_title: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Job Position";
                            };
                            readonly vat: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly sensitive: true;
                                readonly label: "Tax ID / NPWP / VAT";
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                                readonly label: "Email";
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Phone";
                            };
                            readonly mobile: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Mobile";
                            };
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Website";
                            };
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Street";
                            };
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "City";
                            };
                            readonly state: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State Code";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State / Province Name";
                                    };
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & {
                                        required: true;
                                        label: string;
                                    } & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Subdivision Type";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State Code";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State / Province Name";
                                    };
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & {
                                        required: true;
                                        label: string;
                                    } & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Subdivision Type";
                                    };
                                }>);
                            };
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Postal Code";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly company: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly unique: true;
                                    };
                                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly currency: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }>);
                                    };
                                    readonly language: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }>);
                                    };
                                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly default: "UTC";
                                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly unique: true;
                                    };
                                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly currency: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }>);
                                    };
                                    readonly language: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }>);
                                    };
                                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly default: "UTC";
                                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                                    };
                                }>);
                            };
                            readonly is_customer: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: true;
                                readonly label: "Is Customer";
                            };
                            readonly is_supplier: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: false;
                                readonly label: "Is Vendor";
                            };
                            readonly notes: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Internal Notes";
                            };
                            readonly addresses: {
                                kind: "hasMany";
                                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                                label?: string;
                                help?: string;
                                foreignKey?: string;
                                invisible?: import("@moonwitness/orm").Domain | boolean;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "Name";
                            };
                            readonly is_company: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: false;
                                readonly label: "Is a Company";
                            };
                            readonly parent: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                            };
                            readonly job_title: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Job Position";
                            };
                            readonly vat: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly sensitive: true;
                                readonly label: "Tax ID / NPWP / VAT";
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                                readonly label: "Email";
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Phone";
                            };
                            readonly mobile: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Mobile";
                            };
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Website";
                            };
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Street";
                            };
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "City";
                            };
                            readonly state: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State Code";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State / Province Name";
                                    };
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & {
                                        required: true;
                                        label: string;
                                    } & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Subdivision Type";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State Code";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State / Province Name";
                                    };
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & {
                                        required: true;
                                        label: string;
                                    } & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Subdivision Type";
                                    };
                                }>);
                            };
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Postal Code";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly company: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly unique: true;
                                    };
                                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly currency: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }>);
                                    };
                                    readonly language: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }>);
                                    };
                                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly default: "UTC";
                                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly unique: true;
                                    };
                                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly currency: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }>);
                                    };
                                    readonly language: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }>);
                                    };
                                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly default: "UTC";
                                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                                    };
                                }>);
                            };
                            readonly is_customer: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: true;
                                readonly label: "Is Customer";
                            };
                            readonly is_supplier: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: false;
                                readonly label: "Is Vendor";
                            };
                            readonly notes: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Internal Notes";
                            };
                            readonly addresses: {
                                kind: "hasMany";
                                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                                label?: string;
                                help?: string;
                                foreignKey?: string;
                                invisible?: import("@moonwitness/orm").Domain | boolean;
                            };
                        }>);
                    };
                    readonly language: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }>);
                    };
                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Preferred Timezone";
                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                    };
                    readonly role: import("@moonwitness/orm").Field<"system" | "superadmin" | "user", import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: "user";
                        readonly label: "Role";
                    };
                    readonly token_version: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: 1;
                        readonly label: "Token Version";
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly login: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "Login";
                    };
                    readonly password: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "password";
                    };
                    readonly partner: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        required: true;
                        unique: true;
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "Name";
                            };
                            readonly is_company: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: false;
                                readonly label: "Is a Company";
                            };
                            readonly parent: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                            };
                            readonly job_title: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Job Position";
                            };
                            readonly vat: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly sensitive: true;
                                readonly label: "Tax ID / NPWP / VAT";
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                                readonly label: "Email";
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Phone";
                            };
                            readonly mobile: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Mobile";
                            };
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Website";
                            };
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Street";
                            };
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "City";
                            };
                            readonly state: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State Code";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State / Province Name";
                                    };
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & {
                                        required: true;
                                        label: string;
                                    } & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Subdivision Type";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State Code";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State / Province Name";
                                    };
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & {
                                        required: true;
                                        label: string;
                                    } & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Subdivision Type";
                                    };
                                }>);
                            };
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Postal Code";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly company: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly unique: true;
                                    };
                                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly currency: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }>);
                                    };
                                    readonly language: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }>);
                                    };
                                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly default: "UTC";
                                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly unique: true;
                                    };
                                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly currency: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }>);
                                    };
                                    readonly language: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }>);
                                    };
                                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly default: "UTC";
                                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                                    };
                                }>);
                            };
                            readonly is_customer: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: true;
                                readonly label: "Is Customer";
                            };
                            readonly is_supplier: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: false;
                                readonly label: "Is Vendor";
                            };
                            readonly notes: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Internal Notes";
                            };
                            readonly addresses: {
                                kind: "hasMany";
                                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                                label?: string;
                                help?: string;
                                foreignKey?: string;
                                invisible?: import("@moonwitness/orm").Domain | boolean;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "Name";
                            };
                            readonly is_company: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: false;
                                readonly label: "Is a Company";
                            };
                            readonly parent: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                            };
                            readonly job_title: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Job Position";
                            };
                            readonly vat: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly sensitive: true;
                                readonly label: "Tax ID / NPWP / VAT";
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                                readonly label: "Email";
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Phone";
                            };
                            readonly mobile: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Mobile";
                            };
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Website";
                            };
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Street";
                            };
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "City";
                            };
                            readonly state: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State Code";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State / Province Name";
                                    };
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & {
                                        required: true;
                                        label: string;
                                    } & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Subdivision Type";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State Code";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State / Province Name";
                                    };
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & {
                                        required: true;
                                        label: string;
                                    } & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Subdivision Type";
                                    };
                                }>);
                            };
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Postal Code";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly company: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly unique: true;
                                    };
                                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly currency: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }>);
                                    };
                                    readonly language: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }>);
                                    };
                                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly default: "UTC";
                                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly unique: true;
                                    };
                                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly currency: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }>);
                                    };
                                    readonly language: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }>);
                                    };
                                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly default: "UTC";
                                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                                    };
                                }>);
                            };
                            readonly is_customer: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: true;
                                readonly label: "Is Customer";
                            };
                            readonly is_supplier: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: false;
                                readonly label: "Is Vendor";
                            };
                            readonly notes: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Internal Notes";
                            };
                            readonly addresses: {
                                kind: "hasMany";
                                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                                label?: string;
                                help?: string;
                                foreignKey?: string;
                                invisible?: import("@moonwitness/orm").Domain | boolean;
                            };
                        }>);
                    };
                    readonly language: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }>);
                    };
                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Preferred Timezone";
                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                    };
                    readonly role: import("@moonwitness/orm").Field<"system" | "superadmin" | "user", import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: "user";
                        readonly label: "Role";
                    };
                    readonly token_version: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: 1;
                        readonly label: "Token Version";
                    };
                }>);
            };
            readonly deadline: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly pattern: "^\\d{4}-\\d{2}-\\d{2}$";
            };
            readonly won_date: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly pattern: "^\\d{4}-\\d{2}-\\d{2}$";
            };
            readonly lost_date: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly pattern: "^\\d{4}-\\d{2}-\\d{2}$";
            };
            readonly lost_reason: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Lost Reason";
            };
            readonly tags: {
                kind: "hasMany";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly tag: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        required: true;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly pattern: "^#[0-9A-Fa-f]{6}$";
                                readonly default: "#64748B";
                            };
                            readonly description: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly pattern: "^#[0-9A-Fa-f]{6}$";
                                readonly default: "#64748B";
                            };
                            readonly description: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }>);
                    };
                    readonly resource_model: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly pattern: "^[a-z][a-z0-9_]*(?:\\.[a-z][a-z0-9_]*)+$";
                    };
                    readonly resource_id: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly tag: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        required: true;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly pattern: "^#[0-9A-Fa-f]{6}$";
                                readonly default: "#64748B";
                            };
                            readonly description: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly pattern: "^#[0-9A-Fa-f]{6}$";
                                readonly default: "#64748B";
                            };
                            readonly description: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }>);
                    };
                    readonly resource_model: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly pattern: "^[a-z][a-z0-9_]*(?:\\.[a-z][a-z0-9_]*)+$";
                    };
                    readonly resource_id: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                    };
                }>);
                label?: string;
                help?: string;
                foreignKey?: string;
                invisible?: import("@moonwitness/orm").Domain | boolean;
            };
        }> | (() => import("@moonwitness/orm").DefinedModel<{
            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
            };
            readonly partner: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                required: true;
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly label: "Name";
                    };
                    readonly is_company: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: false;
                        readonly label: "Is a Company";
                    };
                    readonly parent: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                    };
                    readonly job_title: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Job Position";
                    };
                    readonly vat: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly sensitive: true;
                        readonly label: "Tax ID / NPWP / VAT";
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                        readonly label: "Email";
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Phone";
                    };
                    readonly mobile: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Mobile";
                    };
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Website";
                    };
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Street";
                    };
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "City";
                    };
                    readonly state: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State Code";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State / Province Name";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                required: true;
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Subdivision Type";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State Code";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State / Province Name";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                required: true;
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Subdivision Type";
                            };
                        }>);
                    };
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Postal Code";
                    };
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly company: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }>);
                    };
                    readonly is_customer: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: true;
                        readonly label: "Is Customer";
                    };
                    readonly is_supplier: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: false;
                        readonly label: "Is Vendor";
                    };
                    readonly notes: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Internal Notes";
                    };
                    readonly addresses: {
                        kind: "hasMany";
                        target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                        label?: string;
                        help?: string;
                        foreignKey?: string;
                        invisible?: import("@moonwitness/orm").Domain | boolean;
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly label: "Name";
                    };
                    readonly is_company: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: false;
                        readonly label: "Is a Company";
                    };
                    readonly parent: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                    };
                    readonly job_title: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Job Position";
                    };
                    readonly vat: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly sensitive: true;
                        readonly label: "Tax ID / NPWP / VAT";
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                        readonly label: "Email";
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Phone";
                    };
                    readonly mobile: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Mobile";
                    };
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Website";
                    };
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Street";
                    };
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "City";
                    };
                    readonly state: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State Code";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State / Province Name";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                required: true;
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Subdivision Type";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State Code";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State / Province Name";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                required: true;
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Subdivision Type";
                            };
                        }>);
                    };
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Postal Code";
                    };
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly company: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }>);
                    };
                    readonly is_customer: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: true;
                        readonly label: "Is Customer";
                    };
                    readonly is_supplier: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: false;
                        readonly label: "Is Vendor";
                    };
                    readonly notes: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Internal Notes";
                    };
                    readonly addresses: {
                        kind: "hasMany";
                        target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                        label?: string;
                        help?: string;
                        foreignKey?: string;
                        invisible?: import("@moonwitness/orm").Domain | boolean;
                    };
                }>);
            };
            readonly company: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly currency: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }>);
                    };
                    readonly language: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }>);
                    };
                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: "UTC";
                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly currency: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }>);
                    };
                    readonly language: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }>);
                    };
                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: "UTC";
                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                    };
                }>);
            };
            readonly stage: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                required: true;
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly sequence: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: 10;
                    };
                    readonly is_won: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: false;
                    };
                    readonly is_lost: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: false;
                    };
                    readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly pattern: "^#[0-9A-Fa-f]{6}$";
                        readonly default: "#64748B";
                        readonly label: "Color";
                    };
                    readonly company: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }>);
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly sequence: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: 10;
                    };
                    readonly is_won: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: false;
                    };
                    readonly is_lost: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: false;
                    };
                    readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly pattern: "^#[0-9A-Fa-f]{6}$";
                        readonly default: "#64748B";
                        readonly label: "Color";
                    };
                    readonly company: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }>);
                    };
                }>);
            };
            readonly probability: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly default: 0;
            };
            readonly expected_revenue_minor: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Expected Revenue (minor units)";
            };
            readonly currency: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly default: "USD";
                readonly label: "Currency";
            };
            readonly description: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Description";
            };
            readonly assigned_to: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly login: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "Login";
                    };
                    readonly password: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "password";
                    };
                    readonly partner: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        required: true;
                        unique: true;
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "Name";
                            };
                            readonly is_company: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: false;
                                readonly label: "Is a Company";
                            };
                            readonly parent: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                            };
                            readonly job_title: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Job Position";
                            };
                            readonly vat: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly sensitive: true;
                                readonly label: "Tax ID / NPWP / VAT";
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                                readonly label: "Email";
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Phone";
                            };
                            readonly mobile: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Mobile";
                            };
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Website";
                            };
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Street";
                            };
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "City";
                            };
                            readonly state: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State Code";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State / Province Name";
                                    };
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & {
                                        required: true;
                                        label: string;
                                    } & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Subdivision Type";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State Code";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State / Province Name";
                                    };
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & {
                                        required: true;
                                        label: string;
                                    } & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Subdivision Type";
                                    };
                                }>);
                            };
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Postal Code";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly company: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly unique: true;
                                    };
                                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly currency: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }>);
                                    };
                                    readonly language: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }>);
                                    };
                                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly default: "UTC";
                                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly unique: true;
                                    };
                                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly currency: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }>);
                                    };
                                    readonly language: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }>);
                                    };
                                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly default: "UTC";
                                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                                    };
                                }>);
                            };
                            readonly is_customer: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: true;
                                readonly label: "Is Customer";
                            };
                            readonly is_supplier: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: false;
                                readonly label: "Is Vendor";
                            };
                            readonly notes: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Internal Notes";
                            };
                            readonly addresses: {
                                kind: "hasMany";
                                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                                label?: string;
                                help?: string;
                                foreignKey?: string;
                                invisible?: import("@moonwitness/orm").Domain | boolean;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "Name";
                            };
                            readonly is_company: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: false;
                                readonly label: "Is a Company";
                            };
                            readonly parent: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                            };
                            readonly job_title: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Job Position";
                            };
                            readonly vat: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly sensitive: true;
                                readonly label: "Tax ID / NPWP / VAT";
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                                readonly label: "Email";
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Phone";
                            };
                            readonly mobile: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Mobile";
                            };
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Website";
                            };
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Street";
                            };
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "City";
                            };
                            readonly state: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State Code";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State / Province Name";
                                    };
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & {
                                        required: true;
                                        label: string;
                                    } & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Subdivision Type";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State Code";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State / Province Name";
                                    };
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & {
                                        required: true;
                                        label: string;
                                    } & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Subdivision Type";
                                    };
                                }>);
                            };
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Postal Code";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly company: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly unique: true;
                                    };
                                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly currency: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }>);
                                    };
                                    readonly language: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }>);
                                    };
                                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly default: "UTC";
                                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly unique: true;
                                    };
                                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly currency: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }>);
                                    };
                                    readonly language: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }>);
                                    };
                                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly default: "UTC";
                                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                                    };
                                }>);
                            };
                            readonly is_customer: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: true;
                                readonly label: "Is Customer";
                            };
                            readonly is_supplier: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: false;
                                readonly label: "Is Vendor";
                            };
                            readonly notes: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Internal Notes";
                            };
                            readonly addresses: {
                                kind: "hasMany";
                                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                                label?: string;
                                help?: string;
                                foreignKey?: string;
                                invisible?: import("@moonwitness/orm").Domain | boolean;
                            };
                        }>);
                    };
                    readonly language: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }>);
                    };
                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Preferred Timezone";
                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                    };
                    readonly role: import("@moonwitness/orm").Field<"system" | "superadmin" | "user", import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: "user";
                        readonly label: "Role";
                    };
                    readonly token_version: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: 1;
                        readonly label: "Token Version";
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly login: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "Login";
                    };
                    readonly password: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        kind: "password";
                    };
                    readonly partner: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        required: true;
                        unique: true;
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "Name";
                            };
                            readonly is_company: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: false;
                                readonly label: "Is a Company";
                            };
                            readonly parent: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                            };
                            readonly job_title: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Job Position";
                            };
                            readonly vat: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly sensitive: true;
                                readonly label: "Tax ID / NPWP / VAT";
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                                readonly label: "Email";
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Phone";
                            };
                            readonly mobile: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Mobile";
                            };
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Website";
                            };
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Street";
                            };
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "City";
                            };
                            readonly state: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State Code";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State / Province Name";
                                    };
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & {
                                        required: true;
                                        label: string;
                                    } & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Subdivision Type";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State Code";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State / Province Name";
                                    };
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & {
                                        required: true;
                                        label: string;
                                    } & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Subdivision Type";
                                    };
                                }>);
                            };
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Postal Code";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly company: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly unique: true;
                                    };
                                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly currency: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }>);
                                    };
                                    readonly language: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }>);
                                    };
                                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly default: "UTC";
                                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly unique: true;
                                    };
                                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly currency: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }>);
                                    };
                                    readonly language: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }>);
                                    };
                                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly default: "UTC";
                                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                                    };
                                }>);
                            };
                            readonly is_customer: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: true;
                                readonly label: "Is Customer";
                            };
                            readonly is_supplier: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: false;
                                readonly label: "Is Vendor";
                            };
                            readonly notes: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Internal Notes";
                            };
                            readonly addresses: {
                                kind: "hasMany";
                                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                                label?: string;
                                help?: string;
                                foreignKey?: string;
                                invisible?: import("@moonwitness/orm").Domain | boolean;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "Name";
                            };
                            readonly is_company: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: false;
                                readonly label: "Is a Company";
                            };
                            readonly parent: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                            };
                            readonly job_title: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Job Position";
                            };
                            readonly vat: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly sensitive: true;
                                readonly label: "Tax ID / NPWP / VAT";
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                                readonly label: "Email";
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Phone";
                            };
                            readonly mobile: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Mobile";
                            };
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Website";
                            };
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Street";
                            };
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "City";
                            };
                            readonly state: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State Code";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State / Province Name";
                                    };
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & {
                                        required: true;
                                        label: string;
                                    } & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Subdivision Type";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State Code";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly label: "State / Province Name";
                                    };
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & {
                                        required: true;
                                        label: string;
                                    } & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Subdivision Type";
                                    };
                                }>);
                            };
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Postal Code";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly company: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly unique: true;
                                    };
                                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly currency: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }>);
                                    };
                                    readonly language: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }>);
                                    };
                                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly default: "UTC";
                                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly unique: true;
                                    };
                                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                    readonly country: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-2 Code";
                                                readonly pattern: "^[A-Z]{2}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "Country Name";
                                            };
                                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Calling Code";
                                            };
                                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                            };
                                        }>);
                                    };
                                    readonly currency: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "ISO Alpha-3 Code";
                                                readonly pattern: "^[A-Z]{3}$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                            readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                        }>);
                                    };
                                    readonly language: {
                                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                                    } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                        kind: "belongsTo";
                                        target: import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                                readonly label: "BCP 47 Code";
                                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                            };
                                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                                readonly required: true;
                                                readonly unique: true;
                                            };
                                        }>);
                                    };
                                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly default: "UTC";
                                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                                    };
                                }>);
                            };
                            readonly is_customer: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: true;
                                readonly label: "Is Customer";
                            };
                            readonly is_supplier: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly default: false;
                                readonly label: "Is Vendor";
                            };
                            readonly notes: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Internal Notes";
                            };
                            readonly addresses: {
                                kind: "hasMany";
                                target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                                label?: string;
                                help?: string;
                                foreignKey?: string;
                                invisible?: import("@moonwitness/orm").Domain | boolean;
                            };
                        }>);
                    };
                    readonly language: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "BCP 47 Code";
                                readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                        }>);
                    };
                    readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Preferred Timezone";
                        readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                    };
                    readonly role: import("@moonwitness/orm").Field<"system" | "superadmin" | "user", import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: "user";
                        readonly label: "Role";
                    };
                    readonly token_version: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly default: 1;
                        readonly label: "Token Version";
                    };
                }>);
            };
            readonly deadline: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly pattern: "^\\d{4}-\\d{2}-\\d{2}$";
            };
            readonly won_date: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly pattern: "^\\d{4}-\\d{2}-\\d{2}$";
            };
            readonly lost_date: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly pattern: "^\\d{4}-\\d{2}-\\d{2}$";
            };
            readonly lost_reason: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Lost Reason";
            };
            readonly tags: {
                kind: "hasMany";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly tag: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        required: true;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly pattern: "^#[0-9A-Fa-f]{6}$";
                                readonly default: "#64748B";
                            };
                            readonly description: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly pattern: "^#[0-9A-Fa-f]{6}$";
                                readonly default: "#64748B";
                            };
                            readonly description: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }>);
                    };
                    readonly resource_model: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly pattern: "^[a-z][a-z0-9_]*(?:\\.[a-z][a-z0-9_]*)+$";
                    };
                    readonly resource_id: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly tag: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        required: true;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly pattern: "^#[0-9A-Fa-f]{6}$";
                                readonly default: "#64748B";
                            };
                            readonly description: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly pattern: "^#[0-9A-Fa-f]{6}$";
                                readonly default: "#64748B";
                            };
                            readonly description: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                        }>);
                    };
                    readonly resource_model: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly pattern: "^[a-z][a-z0-9_]*(?:\\.[a-z][a-z0-9_]*)+$";
                    };
                    readonly resource_id: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                    };
                }>);
                label?: string;
                help?: string;
                foreignKey?: string;
                invisible?: import("@moonwitness/orm").Domain | boolean;
            };
        }>);
    };
    readonly currency: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
        readonly required: true;
        readonly default: "USD";
        readonly label: "Currency";
    };
    readonly description: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
        readonly label: "Description";
    };
    readonly assigned_to: {
        onDelete: import("@moonwitness/orm").OnDeletePolicy;
    } & {
        label: string;
    } & {
        kind: "belongsTo";
        target: import("@moonwitness/orm").DefinedModel<{
            readonly login: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly unique: true;
                readonly label: "Login";
            };
            readonly password: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                kind: "password";
            };
            readonly partner: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                required: true;
                unique: true;
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly label: "Name";
                    };
                    readonly is_company: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: false;
                        readonly label: "Is a Company";
                    };
                    readonly parent: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                    };
                    readonly job_title: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Job Position";
                    };
                    readonly vat: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly sensitive: true;
                        readonly label: "Tax ID / NPWP / VAT";
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                        readonly label: "Email";
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Phone";
                    };
                    readonly mobile: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Mobile";
                    };
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Website";
                    };
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Street";
                    };
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "City";
                    };
                    readonly state: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State Code";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State / Province Name";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                required: true;
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Subdivision Type";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State Code";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State / Province Name";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                required: true;
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Subdivision Type";
                            };
                        }>);
                    };
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Postal Code";
                    };
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly company: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }>);
                    };
                    readonly is_customer: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: true;
                        readonly label: "Is Customer";
                    };
                    readonly is_supplier: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: false;
                        readonly label: "Is Vendor";
                    };
                    readonly notes: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Internal Notes";
                    };
                    readonly addresses: {
                        kind: "hasMany";
                        target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                        label?: string;
                        help?: string;
                        foreignKey?: string;
                        invisible?: import("@moonwitness/orm").Domain | boolean;
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly label: "Name";
                    };
                    readonly is_company: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: false;
                        readonly label: "Is a Company";
                    };
                    readonly parent: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                    };
                    readonly job_title: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Job Position";
                    };
                    readonly vat: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly sensitive: true;
                        readonly label: "Tax ID / NPWP / VAT";
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                        readonly label: "Email";
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Phone";
                    };
                    readonly mobile: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Mobile";
                    };
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Website";
                    };
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Street";
                    };
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "City";
                    };
                    readonly state: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State Code";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State / Province Name";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                required: true;
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Subdivision Type";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State Code";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State / Province Name";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                required: true;
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Subdivision Type";
                            };
                        }>);
                    };
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Postal Code";
                    };
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly company: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }>);
                    };
                    readonly is_customer: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: true;
                        readonly label: "Is Customer";
                    };
                    readonly is_supplier: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: false;
                        readonly label: "Is Vendor";
                    };
                    readonly notes: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Internal Notes";
                    };
                    readonly addresses: {
                        kind: "hasMany";
                        target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                        label?: string;
                        help?: string;
                        foreignKey?: string;
                        invisible?: import("@moonwitness/orm").Domain | boolean;
                    };
                }>);
            };
            readonly language: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "BCP 47 Code";
                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "BCP 47 Code";
                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                }>);
            };
            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Preferred Timezone";
                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
            };
            readonly role: import("@moonwitness/orm").Field<"system" | "superadmin" | "user", import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly default: "user";
                readonly label: "Role";
            };
            readonly token_version: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly default: 1;
                readonly label: "Token Version";
            };
        }> | (() => import("@moonwitness/orm").DefinedModel<{
            readonly login: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly unique: true;
                readonly label: "Login";
            };
            readonly password: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                kind: "password";
            };
            readonly partner: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                required: true;
                unique: true;
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly label: "Name";
                    };
                    readonly is_company: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: false;
                        readonly label: "Is a Company";
                    };
                    readonly parent: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                    };
                    readonly job_title: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Job Position";
                    };
                    readonly vat: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly sensitive: true;
                        readonly label: "Tax ID / NPWP / VAT";
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                        readonly label: "Email";
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Phone";
                    };
                    readonly mobile: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Mobile";
                    };
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Website";
                    };
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Street";
                    };
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "City";
                    };
                    readonly state: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State Code";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State / Province Name";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                required: true;
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Subdivision Type";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State Code";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State / Province Name";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                required: true;
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Subdivision Type";
                            };
                        }>);
                    };
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Postal Code";
                    };
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly company: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }>);
                    };
                    readonly is_customer: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: true;
                        readonly label: "Is Customer";
                    };
                    readonly is_supplier: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: false;
                        readonly label: "Is Vendor";
                    };
                    readonly notes: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Internal Notes";
                    };
                    readonly addresses: {
                        kind: "hasMany";
                        target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                        label?: string;
                        help?: string;
                        foreignKey?: string;
                        invisible?: import("@moonwitness/orm").Domain | boolean;
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly label: "Name";
                    };
                    readonly is_company: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: false;
                        readonly label: "Is a Company";
                    };
                    readonly parent: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                    };
                    readonly job_title: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Job Position";
                    };
                    readonly vat: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly sensitive: true;
                        readonly label: "Tax ID / NPWP / VAT";
                    };
                    readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly unique: true;
                        readonly label: "Email";
                    };
                    readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Phone";
                    };
                    readonly mobile: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Mobile";
                    };
                    readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Website";
                    };
                    readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Street";
                    };
                    readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "City";
                    };
                    readonly state: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State Code";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State / Province Name";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                required: true;
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Subdivision Type";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State Code";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly label: "State / Province Name";
                            };
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & {
                                required: true;
                                label: string;
                            } & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly type: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Subdivision Type";
                            };
                        }>);
                    };
                    readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Postal Code";
                    };
                    readonly country: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "ISO Alpha-2 Code";
                                readonly pattern: "^[A-Z]{2}$";
                            };
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                                readonly label: "Country Name";
                            };
                            readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Calling Code";
                            };
                            readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "ISO Alpha-3 Code";
                                readonly pattern: "^[A-Z]{3}$";
                            };
                            readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                            };
                        }>);
                    };
                    readonly company: {
                        onDelete: import("@moonwitness/orm").OnDeletePolicy;
                    } & {
                        label: string;
                    } & {
                        kind: "belongsTo";
                        target: import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }> | (() => import("@moonwitness/orm").DefinedModel<{
                            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly unique: true;
                            };
                            readonly email: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly unique: true;
                            };
                            readonly phone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly website: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly street: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly city: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly postal_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                            readonly country: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-2 Code";
                                        readonly pattern: "^[A-Z]{2}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "Country Name";
                                    };
                                    readonly phone_code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Calling Code";
                                    };
                                    readonly code_alpha3: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly vat_label: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly label: "Tax ID Label (e.g. NPWP, VAT, EIN)";
                                    };
                                }>);
                            };
                            readonly currency: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "ISO Alpha-3 Code";
                                        readonly pattern: "^[A-Z]{3}$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                    readonly symbol: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                                }>);
                            };
                            readonly language: {
                                onDelete: import("@moonwitness/orm").OnDeletePolicy;
                            } & import("@moonwitness/orm").BelongsToOptions<import("@moonwitness/orm").EnvironmentLike> & {
                                kind: "belongsTo";
                                target: import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }> | (() => import("@moonwitness/orm").DefinedModel<{
                                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                        readonly label: "BCP 47 Code";
                                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                                    };
                                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                        readonly required: true;
                                        readonly unique: true;
                                    };
                                }>);
                            };
                            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                                readonly required: true;
                                readonly default: "UTC";
                                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
                            };
                        }>);
                    };
                    readonly is_customer: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: true;
                        readonly label: "Is Customer";
                    };
                    readonly is_supplier: import("@moonwitness/orm").Field<boolean, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly default: false;
                        readonly label: "Is Vendor";
                    };
                    readonly notes: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly label: "Internal Notes";
                    };
                    readonly addresses: {
                        kind: "hasMany";
                        target: typeof import("@moonwitness/orm").BaseModel | (() => typeof import("@moonwitness/orm").BaseModel);
                        label?: string;
                        help?: string;
                        foreignKey?: string;
                        invisible?: import("@moonwitness/orm").Domain | boolean;
                    };
                }>);
            };
            readonly language: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                label: string;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "BCP 47 Code";
                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly code: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                        readonly label: "BCP 47 Code";
                        readonly pattern: "^(?:[A-Za-z]{2,8}|x)(?:-[A-Za-z0-9]{1,8})*$";
                    };
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                }>);
            };
            readonly timezone: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly label: "Preferred Timezone";
                readonly pattern: "^(?:UTC|[A-Za-z_+-]+(?:/[A-Za-z0-9_+-]+)+)$";
            };
            readonly role: import("@moonwitness/orm").Field<"system" | "superadmin" | "user", import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly default: "user";
                readonly label: "Role";
            };
            readonly token_version: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly default: 1;
                readonly label: "Token Version";
            };
        }>);
    };
    readonly deadline: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
        readonly pattern: "^\\d{4}-\\d{2}-\\d{2}$";
    };
    readonly confirm_date: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
        readonly pattern: "^\\d{4}-\\d{2}-\\d{2}$";
    };
    readonly total_amount_minor: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
        readonly label: "Total Amount (minor units)";
    };
    readonly tags: {
        kind: "hasMany";
        target: import("@moonwitness/orm").DefinedModel<{
            readonly tag: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                required: true;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly pattern: "^#[0-9A-Fa-f]{6}$";
                        readonly default: "#64748B";
                    };
                    readonly description: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly pattern: "^#[0-9A-Fa-f]{6}$";
                        readonly default: "#64748B";
                    };
                    readonly description: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                }>);
            };
            readonly resource_model: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly pattern: "^[a-z][a-z0-9_]*(?:\\.[a-z][a-z0-9_]*)+$";
            };
            readonly resource_id: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
            };
        }> | (() => import("@moonwitness/orm").DefinedModel<{
            readonly tag: {
                onDelete: import("@moonwitness/orm").OnDeletePolicy;
            } & {
                required: true;
            } & {
                kind: "belongsTo";
                target: import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly pattern: "^#[0-9A-Fa-f]{6}$";
                        readonly default: "#64748B";
                    };
                    readonly description: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                }> | (() => import("@moonwitness/orm").DefinedModel<{
                    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly required: true;
                        readonly unique: true;
                    };
                    readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                        readonly pattern: "^#[0-9A-Fa-f]{6}$";
                        readonly default: "#64748B";
                    };
                    readonly description: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
                }>);
            };
            readonly resource_model: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly pattern: "^[a-z][a-z0-9_]*(?:\\.[a-z][a-z0-9_]*)+$";
            };
            readonly resource_id: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
            };
        }>);
        label?: string;
        help?: string;
        foreignKey?: string;
        invisible?: import("@moonwitness/orm").Domain | boolean;
    };
}>;
export declare const SaleOrderLine: import("@moonwitness/orm").DefinedModel<{
    readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
        readonly required: true;
    };
    readonly order_id: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
        readonly required: true;
        readonly label: "Order";
    };
    readonly product: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
        readonly required: true;
        readonly label: "Product";
    };
    readonly quantity: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
        readonly required: true;
        readonly default: 1;
    };
    readonly unit_price_minor: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
        readonly label: "Unit Price (minor units)";
    };
    readonly discount_percent: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
        readonly required: true;
        readonly default: 0;
    };
    readonly subtotal_minor: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
        readonly label: "Subtotal (minor units)";
    };
    readonly sequence: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
        readonly required: true;
        readonly default: 10;
    };
}>;
export declare const SaleOrderTagLink: import("@moonwitness/orm").DefinedModel<{
    readonly tag: {
        onDelete: import("@moonwitness/orm").OnDeletePolicy;
    } & {
        required: true;
    } & {
        kind: "belongsTo";
        target: import("@moonwitness/orm").DefinedModel<{
            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly unique: true;
            };
            readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly pattern: "^#[0-9A-Fa-f]{6}$";
                readonly default: "#64748B";
            };
            readonly description: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
        }> | (() => import("@moonwitness/orm").DefinedModel<{
            readonly name: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly required: true;
                readonly unique: true;
            };
            readonly color: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
                readonly pattern: "^#[0-9A-Fa-f]{6}$";
                readonly default: "#64748B";
            };
            readonly description: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & import("@moonwitness/orm").FieldOptions<string, import("@moonwitness/orm").EnvironmentLike>;
        }>);
    };
    readonly resource_model: import("@moonwitness/orm").Field<string, import("@moonwitness/orm").EnvironmentLike> & {
        readonly required: true;
        readonly pattern: "^[a-z][a-z0-9_]*(?:\\.[a-z][a-z0-9_]*)+$";
    };
    readonly resource_id: import("@moonwitness/orm").Field<number, import("@moonwitness/orm").EnvironmentLike> & {
        readonly required: true;
    };
}>;
//# sourceMappingURL=index.d.ts.map
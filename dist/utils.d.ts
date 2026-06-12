/**
 * Returns a new configuredProperties object with any default values set from
 * the given definition if they aren't set already
 *
 * @param properties
 * @param initial
 */
import { IFormDefinition, IFormDefinitionProperty } from './models';
/**
 * Ensure that the input values match the property definitions
 */
export declare function sanitizeValues<T>(definition: IFormDefinition, initialValue?: any): T;
/**
 * Add the 'name' field from the property ID and sort them by the 'order' property
 */
export declare function enrichAndOrderProperties(definition: IFormDefinition): {
    name: string;
    required: any;
    type: string;
    arrayDefinition?: IFormDefinition;
    arrayDefinitionOptions?: import("./models").IFormArrayDefinitionOptions;
    controlHint?: string;
    dataList?: string[];
    defaultValue?: any;
    description?: string;
    disabled?: boolean;
    displayName?: string;
    displayNameCheckbox?: string;
    enum?: import("./models").IFormPropertyValue[];
    extendedOptions?: {
        [name: string]: any;
    };
    fieldAttributes?: import("./models").IFormFieldAttributes;
    formGroupAttributes?: import("./models").IFormFieldAttributes;
    labelHint?: string;
    mapsetKeys?: import("./models").IMapsetKey[];
    mapsetValueDefinition?: IFormDefinitionProperty;
    mapsetOptions?: import("./models").IMapsetOptions;
    order?: number;
    placeholder?: string;
    relation?: import("./models").IFormPropertyRelation[];
    secret?: boolean;
}[];
/**
 * Converts various values passed into the property type to known input types
 *
 * @param property
 */
export declare function massageType(property: IFormDefinitionProperty): string;
/**
 * Ensure that the 'required' property is false for checkboxes and hidden fields
 *
 * This is a candidate for removal in the future, as it's a workaround
 *
 * @param property
 */
export declare function massageRequired(property: IFormDefinitionProperty): any;
export declare function check(property: IFormDefinitionProperty): boolean;
export declare function getNewArrayRow(definition: IFormDefinition): unknown;
export declare function getNewArrayRows(missing: number, definition: IFormDefinition): any[];
export declare function sanitizeInitialArrayValue(definition: IFormDefinition, value?: any[], minimum?: number): any[];
/**
 * Converts the given value from a string to the type defined in the property definition
 *
 * This is a candidate for removal as it's a workaround
 *
 * @param property
 * @param value
 * @param defaultValue
 */
export declare function massageValue(property: IFormDefinitionProperty, value?: any, defaultValue?: any): any;
export declare function renderFileName(inputText: string): string;

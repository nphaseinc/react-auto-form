import { IFormDefinition, IRenderFieldProps } from './models';
export declare function useFormBuilder(): {
    getField: (props: IRenderFieldProps) => any;
    getInitialValues: (definition: IFormDefinition, initialValues: any) => any;
    getPropertiesArray: (definition: IFormDefinition) => {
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
        mapsetValueDefinition?: import("./models").IFormDefinitionProperty;
        mapsetOptions?: import("./models").IMapsetOptions;
        order?: number;
        placeholder?: string;
        relation?: import("./models").IFormPropertyRelation[];
        secret?: boolean;
    }[];
};

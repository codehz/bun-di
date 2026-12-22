export type Decorator = ClassDecorator | MemberDecorator;
export type MemberDecorator = <T>(target: Target, propertyKey: PropertyKey, descriptor?: TypedPropertyDescriptor<T>) => TypedPropertyDescriptor<T> | void;
export type MetadataKey = string | symbol;
export type PropertyKey = string | symbol;
export type Target = object | Function;
export declare function decorate(decorators: ClassDecorator[], target: Function): Function;
export declare function decorate(decorators: MemberDecorator[], target: object, propertyKey?: PropertyKey, attributes?: PropertyDescriptor): PropertyDescriptor | undefined;
export declare function metadata<MetadataValue>(metadataKey: MetadataKey, metadataValue: MetadataValue): (target: Target, propertyKey?: PropertyKey) => void;
export declare function getMetadata<MetadataValue>(metadataKey: MetadataKey, target: Target, propertyKey?: PropertyKey): MetadataValue | undefined;
export declare function getOwnMetadata<MetadataValue>(metadataKey: MetadataKey, target: Target, propertyKey?: PropertyKey): MetadataValue | undefined;
export declare function hasOwnMetadata(metadataKey: MetadataKey, target: Target, propertyKey?: PropertyKey): boolean;
export declare function hasMetadata(metadataKey: MetadataKey, target: Target, propertyKey?: PropertyKey): boolean;
export declare function defineMetadata<MetadataValue>(metadataKey: MetadataKey, metadataValue: MetadataValue, target: Target, propertyKey?: PropertyKey): void;
export declare function getMetadataKeys(target: Target, propertyKey?: PropertyKey): MetadataKey[];
export declare function getOwnMetadataKeys(target: Target, propertyKey?: PropertyKey): MetadataKey[];
export declare function deleteMetadata(metadataKey: MetadataKey, target: Target, propertyKey?: PropertyKey): boolean;
export declare const Reflection: {
    decorate: typeof decorate;
    defineMetadata: typeof defineMetadata;
    deleteMetadata: typeof deleteMetadata;
    getMetadata: typeof getMetadata;
    getMetadataKeys: typeof getMetadataKeys;
    getOwnMetadata: typeof getOwnMetadata;
    getOwnMetadataKeys: typeof getOwnMetadataKeys;
    hasMetadata: typeof hasMetadata;
    hasOwnMetadata: typeof hasOwnMetadata;
    metadata: typeof metadata;
};
declare global {
    namespace Reflect {
        function decorate(decorators: ClassDecorator[], target: Function): Function;
        function decorate(decorators: MemberDecorator[], target: object, propertyKey?: PropertyKey, attributes?: PropertyDescriptor): PropertyDescriptor | undefined;
        function defineMetadata<MetadataValue>(metadataKey: MetadataKey, metadataValue: MetadataValue, target: Target, propertyKey?: PropertyKey): void;
        function getMetadata<MetadataValue>(metadataKey: MetadataKey, target: Target, propertyKey?: PropertyKey): MetadataValue | undefined;
        function getOwnMetadata<MetadataValue>(metadataKey: MetadataKey, target: Target, propertyKey?: PropertyKey): MetadataValue | undefined;
        function hasOwnMetadata(metadataKey: MetadataKey, target: Target, propertyKey?: PropertyKey): boolean;
        function hasMetadata(metadataKey: MetadataKey, target: Target, propertyKey?: PropertyKey): boolean;
        function metadata<MetadataValue>(metadataKey: MetadataKey, metadataValue: MetadataValue): (target: Target, propertyKey?: PropertyKey) => void;
        function getMetadataKeys(target: Target, propertyKey?: PropertyKey): MetadataKey[];
        function getOwnMetadataKeys(target: Target, propertyKey?: PropertyKey): MetadataKey[];
        function deleteMetadata(metadataKey: MetadataKey, target: Target, propertyKey?: PropertyKey): boolean;
    }
}

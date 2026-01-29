import {CharField, charField} from "@web/views/fields/char/char_field";

// Extract the new prop from field options
const _extractProps = charField.extractProps;
charField.extractProps = ({attrs, options}) => {
    return Object.assign(_extractProps({attrs, options}), {
        maxLength: options.size,
    });
};

// Let the CharField component know that there is a new prop
CharField.props = {
    ...CharField.props,
    maxLength: {type: Number, optional: true},
};

// Use the new prop in CharField component's maxLength getter
const _original_getter = Object.getOwnPropertyDescriptor(
    CharField.prototype,
    "maxLength"
).get;
Object.defineProperty(CharField.prototype, "maxLength", {
    get: function () {
        return this.props.maxLength || _original_getter.apply(this);
    },
});

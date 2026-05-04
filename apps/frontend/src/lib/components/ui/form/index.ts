import * as FormPrimitive from "formsnap"
import 描述 from "./form-description.svelte"
import Label from "./form-label.svelte"
import FieldErrors from "./form-field-errors.svelte"
import Field from "./form-field.svelte"
import Button from "./form-button.svelte"
import 字段et from "./form-fieldset.svelte"
import Legend from "./form-legend.svelte"
import ElementField from "./form-element-field.svelte"

const Control = FormPrimitive.Control

export {
  Field,
  Control,
  Label,
  FieldErrors,
  描述,
  字段et,
  Legend,
  ElementField,
  Button,
  //
  Field as FormField,
  Control as FormControl,
  描述 as Form描述,
  Label as FormLabel,
  FieldErrors as FormFieldErrors,
  字段et as Form字段et,
  Legend as FormLegend,
  ElementField as FormElementField,
  Button as FormButton,
}

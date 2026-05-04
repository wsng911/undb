<script lang="ts">
  import * as FormPrimitive from "formsnap"
  import { cn } from "$lib/utils.js"

  type $$Props = FormPrimitive.FieldErrorsProps & {
    errorClasses?: string | undefined | null
  }

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
  export let errorClasses: $$Props["class"] = undefined
</script>

<FormPrimitive.FieldErrors
  class={cn("text-destructive text-[0.8rem] font-medium", class名称)}
  {...$$restProps}
  let:errors
  let:fieldErrorsAttrs
  let:errorAttrs
>
  <slot {errors} {fieldErrorsAttrs} {errorAttrs}>
    {#each errors as error}
      <div {...errorAttrs} class={cn(errorClasses)}>{error}</div>
    {/each}
  </slot>
</FormPrimitive.FieldErrors>

<script lang="ts" context="module">
  import type { FormPath, SuperForm } from "sveltekit-superforms"
  type T = Record<string, unknown>
  type U = FormPath<T>
</script>

<script lang="ts" generics="T extends Record<string, unknown>, U extends FormPath<T>">
  import type { HTMLAttributes } from "svelte/elements"
  import * as FormPrimitive from "formsnap"
  import { cn } from "$lib/utils.js"

  type $$Props = FormPrimitive.FieldProps<T, U> & HTMLAttributes<HTMLElement>

  export let form: SuperForm<T>
  export let name: U

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<FormPrimitive.Field {form} {name} let:constraints let:errors let:tainted let:value>
  <div class={cn("space-y-2", class名称)}>
    <slot {constraints} {errors} {tainted} {value} />
  </div>
</FormPrimitive.Field>

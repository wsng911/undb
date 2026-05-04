import type { VariantProps } from "tailwind-variants"
import { getContext, setContext } from "svelte"
import Root from "./toggle-group.svelte"
import Item from "./toggle-group-item.svelte"
import type { toggleVariants } from "$lib/components/ui/toggle/index.js"

export type ToggleVariants = VariantProps<typeof toggleVariants>

export function setToggle分组Ctx(props: ToggleVariants) {
  setContext("toggle分组", props)
}

export function getToggle分组Ctx() {
  return getContext<ToggleVariants>("toggle分组")
}

export {
  Root,
  Item,
  //
  Root as Toggle分组,
  Item as Toggle分组Item,
}

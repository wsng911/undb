import Root from "./card.svelte"
import Content from "./card-content.svelte"
import 描述 from "./card-description.svelte"
import Footer from "./card-footer.svelte"
import Header from "./card-header.svelte"
import Title from "./card-title.svelte"

export {
  Root,
  Content,
  描述,
  Footer,
  Header,
  Title,
  //
  Root as Card,
  Content as CardContent,
  描述 as Card描述,
  Footer as CardFooter,
  Header as CardHeader,
  Title as CardTitle,
}

export type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6"

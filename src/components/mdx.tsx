import { Suspense, lazy, type ComponentType } from "react";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import { Step, Steps } from "fumadocs-ui/components/steps";
import type { MDXComponents } from "mdx/types";

/**
 * Forms are large (Base UI controls, code generator, Shiki), so they load on demand: their code
 * only ships to the pages that render them.
 */
function lazyNamed<T extends Record<string, ComponentType<any>>>(
  load: () => Promise<T>,
  name: keyof T & string,
) {
  const Component = lazy(async () => ({ default: (await load())[name] })) as ComponentType<any>;
  return (props: Record<string, unknown>) => (
    <Suspense fallback={null}>
      <Component {...(props as any)} />
    </Suspense>
  );
}

const forms = () => import("@/components/forms/ConfigForm");
const queries = () => import("@/components/Query");

export default {
  ...defaultMdxComponents,
  Tab,
  Tabs,
  Step,
  Steps,
  ConfigForm: lazyNamed(forms, "ConfigForm"),
  FormArray: lazyNamed(forms, "FormArray"),
  FormCheckbox: lazyNamed(forms, "FormCheckbox"),
  FormObjectArray: lazyNamed(forms, "FormObjectArray"),
  FormSelect: lazyNamed(forms, "FormSelect"),
  FormText: lazyNamed(forms, "FormText"),
  FormUsage: lazyNamed(forms, "FormUsage"),
  Query: lazyNamed(queries, "Query"),
  QueryArgument: lazyNamed(queries, "QueryArgument"),
  QueryArguments: lazyNamed(queries, "QueryArguments"),
  QueryDisplay: lazyNamed(queries, "QueryDisplay"),
  QueryDisplayItem: lazyNamed(queries, "QueryDisplayItem"),
  QueryExample: lazyNamed(queries, "QueryExample"),
  QueryForm: lazyNamed(queries, "QueryForm"),
  QueryFormItem: lazyNamed(queries, "QueryFormItem"),
} satisfies MDXComponents;

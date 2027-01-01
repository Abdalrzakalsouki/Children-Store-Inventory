0. View the Figma file

1. Use the Figma MCP to connect to the project.

(An MCP is a great way to let an LLM use all the available tools from any provider, such as Figma.)

2. Let the LLM analyse the project and extract key details (design system, requirements, accessibility).

(While the context allows the LLM to use Figma tools, using a Markdown file is always a preferable way of working for different reasons, such as having a quick reference in the codebase, costing fewer credits, and being easier to work with and understand, especially for something like a design system that should not change often.)

- Prompt example:

  'Inspect the entire design system in the Figma project, including colours, typography, spacing, layout, components, mockup data, radius, elevation/shadows, accessibility, animations, and different states of each component. Then document everything in a Markdown file inside the docs folder.'

3. Let the LLM extract the mock data and required assets.

'Extract any required assets, such as images and typography, into the assets folder.'

(This makes sure that we do not forget any assets, even though we may already have them. For example, a variant of a font.)

4. Verification step: Make sure everything looks correct.

(Go through the Markdown files and check how the JSON data looks.)

5. Brainstorm, determine the stack and tools.

(Critical step. It saves time by avoiding additional future changes or deadlock mistakes. A stack or tool choice usually stays. The choice was React and Vite with pure CSS. The reason is that React is enough for such a task, and something like Next.js, for example, is overkill. Vite is preferable when working with modern React because it is much faster than Webpack, and CSS Modules are lightweight and sufficient.)

6. Add references.

(Handy for test validation and when the context-free tier runs out.)

7. Determine and build the components.

8. Run browser tests + use a separate LLM as a second tester + quick stress/monkey tests.

(LLMs tend to favour their own solutions and sometimes write tests that are designed to pass their approach. They can also make wrong assumptions when pulling the wrong docs or when working with limited context. It is always advisable to use a completely separate LLM to do the final validation.)

9. Run the project manually.

10. Run a check for any security issues, especially in the packages used.

(With LLMs, security issues can become much more common, especially with famous packages and libraries. So it is critical to always check for them)

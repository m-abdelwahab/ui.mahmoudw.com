export default function ProseDemo() {
  return (
    <div className="flex flex-col gap-2">
      <article className="typeset typeset-docs mx-auto w-full max-w-[38em]">
        <p className="text-2xs font-medium tracking-wide text-fg-3 uppercase">
          Design system · 6 min read
        </p>
        <h1>Write a token brief the theme can check</h1>
        <p>
          A colour change fails in review, not in the diff. By then the page has
          shipped and the only thing left to change is a screenshot. Write the
          brief so the person reviewing the theme can check it against a named
          surface.
        </p>
        <p>
          The theme plan only moves two things: colour and roundness. Everything
          else — type, density, spacing, motion — stays exactly where the product grammar put
          it. That constraint is the point. It makes a visual change reviewable
          without reopening every component.
        </p>

        <h2>Name the role, not the value</h2>
        <p>
          A brief that says “use <code>#5e6ad2</code>” cannot survive a dark
          theme. A brief that says “the primary action is accent step 9” can.
          Name the role, then name the surface it lands on:
        </p>
        <ul>
          <li><strong>window</strong> — the chrome behind the panel; gray 1.</li>
          <li><strong>panel</strong> — the content surface; gray 1–2.</li>
          <li><strong>control</strong> — a secondary action at rest; gray 3.</li>
          <li><strong>floating</strong> — every menu and dialog; one step up.</li>
        </ul>

        <blockquote>
          <p>
            If a surface has no role, it does not get a colour. It gets a role
            first, and the colour follows in both themes.
          </p>
        </blockquote>

        <h2>Put the terms in a table</h2>
        <p>
          Four rows cover most agreements. Anything longer is a migration, and
          should be one.
        </p>
        <table>
          <thead>
            <tr>
              <th>Term</th>
              <th>Write</th>
              <th>Avoid</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Colour</td>
              <td>Role token, both themes</td>
              <td>A hex value</td>
            </tr>
            <tr>
              <td>Radius</td>
              <td>Role token by object</td>
              <td>A pixel value</td>
            </tr>
            <tr>
              <td>Contrast</td>
              <td>4.5:1 body, 3:1 boundaries</td>
              <td>“Looks fine”</td>
            </tr>
            <tr>
              <td>Review</td>
              <td>One pass per theme</td>
              <td>Final approval</td>
            </tr>
          </tbody>
        </table>

        <h3>Ask for points, not sentences</h3>
        <p>
          Three checkable points are plenty, and the reviewer should be free to
          drop two. Keep the measured value in the code sample so it can be
          re-run:
        </p>
        <pre>
          <code>{`const roles = {
  window: 'gray-1',
  panel: 'gray-2',
  control: 'gray-3',
  floating: 'gray-2',
}`}</code>
        </pre>
        <details>
          <summary>Appendix: the measured contrast table</summary>
          <p>
            Run the audit in both themes. The two intensity steps below are the
            only values that still drift; everything else is a role swap.
          </p>
          <ul>
            <li>Body text: 5.1:1 light, 5.4:1 dark.</li>
            <li>Boundaries: 3.4:1 light, 3.6:1 dark.</li>
            <li>Primary on solid: 4.8:1 light, 5.2:1 dark.</li>
          </ul>
        </details>
        <p>
          Read the brief aloud and time it. If it runs over a minute, cut a point
          and say so in the same message. The next reader will thank you.
        </p>
        <p>
          <a href="#prose">Read the full token audit</a> for the measured
          contrast table and the two intensity steps that still drift.
        </p>
      </article>
      <p className="text-xs text-fg-3">
        The docs typeset profile: serif headings, 16 / 1.75 body, one content
        measure, tables and code on the same column.
      </p>
    </div>
  )
}

import { projects, skillGroups } from "@/src/data";

/** Which projects list a given skill in their stack or methods (case-insensitive). */
function usedIn(skill: string): string[] {
  const needle = skill.toLowerCase();
  return projects
    .filter((project) =>
      [...project.stack, ...(project.methods ?? [])].some((item) => item.toLowerCase() === needle),
    )
    .map((project) => project.title);
}

/**
 * Skills with the projects that use them, derived from the project data so
 * the two can never drift apart.
 */
export function ToolkitTable() {
  return (
    <div className="grid gap-x-6 gap-y-8 md:grid-cols-3">
      {skillGroups.map((group) => (
        <div key={group.label}>
          <h3 className="label">{group.label}</h3>
          <ul className="mt-2 border-t border-rule-strong">
            {group.items.map((skill) => {
              const used = usedIn(skill);
              return (
                <li className="border-b border-rule py-2.5" key={skill}>
                  <p className="leading-snug font-medium">{skill}</p>
                  {used.length > 0 ? (
                    <p className="mt-0.5 text-[0.875rem] leading-snug text-muted">
                      <span className="sr-only">Used in </span>
                      {used.join(", ")}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

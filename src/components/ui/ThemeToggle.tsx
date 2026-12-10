import { useEffect, useRef, useState } from "react";
import { Sun, Moon, Monitor, ChevronDown, Check } from "lucide-react";

type Theme = "light" | "dark" | "system";

const themes = [
  { value: "light", label: "Claro", icon: Sun },
  { value: "dark", label: "Oscuro", icon: Moon },
  { value: "system", label: "Sistema", icon: Monitor },
] as const;

function getTheme(): Theme {
  try {
    const saved = localStorage.getItem("theme");

    if (saved === "light" || saved === "dark" || saved === "system") {
      return saved;
    }
  } catch {}

  return "system";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("system");
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const ActiveIcon =
    themes.find((item) => item.value === theme)?.icon ?? Monitor;

  // Recuperar preferencia almacenada
  useEffect(() => {
    setTheme(getTheme());
    setMounted(true);
  }, []);

  // Aplicar tema y detectar cambios del sistema
  useEffect(() => {
    if (!mounted) return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = () => {
      const isDark =
        theme === "dark" || (theme === "system" && mediaQuery.matches);

      document.documentElement.classList.toggle("dark", isDark);
    };

    applyTheme();

    mediaQuery.addEventListener("change", applyTheme);

    document.addEventListener("astro:after-swap", applyTheme);

    return () => {
      mediaQuery.removeEventListener("change", applyTheme);

      document.removeEventListener("astro:after-swap", applyTheme);
    };
  }, [theme, mounted]);

  // Cerrar al hacer clic fuera o presionar Escape
  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);

      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  // Sincronizar entre pestañas
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === "theme" || event.key === null) {
        setTheme(getTheme());
      }
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const handleSelect = (value: Theme) => {
    setTheme(value);
    setOpen(false);

    try {
      localStorage.setItem("theme", value);
    } catch {}

    triggerRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      {/* Selector */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        aria-label="Cambiar tema"
        aria-expanded={open}
        title="Cambiar tema"
        className={`
          inline-flex h-8 items-center justify-center
          gap-1.5 rounded-md px-2 text-ink-muted
          transition-colors hover:bg-subtle hover:text-ink
          ${open ? "bg-subtle text-ink" : ""}
        `}
      >
        <ActiveIcon size={16} strokeWidth={1.5} aria-hidden="true" />

        <ChevronDown
          size={12}
          strokeWidth={1.5}
          aria-hidden="true"
          className={`
            text-ink-subtle transition-transform
            duration-200 motion-reduce:transition-none
            ${open ? "rotate-180" : ""}
          `}
        />
      </button>

      {/* Desplegable */}
      <div
        role="group"
        aria-label="Seleccionar apariencia"
        inert={!open}
        className={`
          ui-dropdown absolute right-0 top-full z-50 mt-2
          origin-top-right transition-all duration-150
          motion-reduce:transition-none
          ${
            open
              ? "visible translate-y-0 scale-100 opacity-100"
              : "invisible -translate-y-1 scale-95 opacity-0 pointer-events-none"
          }
        `}
      >
        {themes.map(({ value, label, icon: Icon }) => {
          const active = theme === value;

          return (
            <button
              key={value}
              type="button"
              onClick={() => handleSelect(value)}
              aria-pressed={active}
              className="ui-dropdown-item"
            >
              <Icon size={16} strokeWidth={1.5} />

              <span className="flex-1">{label}</span>

              <Check
                size={14}
                strokeWidth={1.8}
                className={active ? "opacity-100" : "opacity-0"}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

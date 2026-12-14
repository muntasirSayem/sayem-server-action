"use client";
import { useTheme } from "next-themes";
import { Moon, Sun } from "@gravity-ui/icons";
import { Switch } from "@heroui/react";

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();

  return (
    <Switch
      size="lg"
      onChange={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {({ isSelected }) => (
        <Switch.Content>
          <Switch.Control className={isSelected ? "bg-black" : "bg-gray-300"}>
            <Switch.Thumb>
              <Switch.Icon>
                {isSelected ? (
                  <Sun className="size-3 text-inherit opacity-100" />
                ) : (
                  <Moon className="size-3 text-inherit opacity-70" />
                )}
              </Switch.Icon>
            </Switch.Thumb>
          </Switch.Control>
        </Switch.Content>
      )}
    </Switch>
  );
};

export default ThemeToggle;

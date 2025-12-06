export const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme)
    localStorage.setItem("data-theme", theme)
}
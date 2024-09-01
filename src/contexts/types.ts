export type ThemeConfig = {
    mode: 'dark' | 'light'
    changeMode?: ( mode: 'dark' | 'light' ) => void
}
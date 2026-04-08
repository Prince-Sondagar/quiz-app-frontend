

export const getStore = <T>(key: string): T | null => {
    const data = localStorage.getItem(key)

    if (data !== null) {
        return JSON.parse(data) as T;
    }
    return null
}

export const setStore = (key: string, data: any) => {
    const result = localStorage.setItem(key, data)
    return result;
}

export const removeFromStore = (key: string) => {
    const result = localStorage.removeItem(key)
    return result;
}
function formatDate(value) {
    const date = value instanceof Date ? value : new Date(value);

    if (Number.isNaN(date.getTime())) {
        throw new RangeError('Invalid date');
    }

    const pad = (part) => String(part).padStart(2, '0');
    const formattedDate = `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;

    if (date.getHours() === 0 && date.getMinutes() === 0) {
        return formattedDate;
    }

    return `${formattedDate} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

module.exports = formatDate;

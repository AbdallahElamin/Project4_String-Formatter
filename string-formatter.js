function cleanText(text=String) {
    return text.trim();
}

function capitalize(text=String) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function formatDisplayName(firstName=String, lastName=String) {
    firstName = capitalize(cleanText(firstName));
    lastName = capitalize(cleanText(lastName));
    return firstName + " " + lastName;
}

console.log(formatDisplayName('  ava', 'STONE  '));
console.log(formatDisplayName('nOAh', '  kim'));
console.log(formatDisplayName('  mINA  ', 'pATEL'));
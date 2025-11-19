module.exports = (content) => {
    const bannedWords = ["xấu", "chửi", "tục"]
    let filtered = content;

    bannedWords.forEach(word => {
        const regex = new RegExp(word, "gi");
        filtered = filtered.replace(regex, "***");
    });

    return filtered;
}
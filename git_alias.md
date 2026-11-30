git config --local alias.lc '!f() {
git add . &&
filename=$(git diff --cached --name-only --diff-filter=A) &&
git commit -m "feat: add ${filename} solution" &&
git push
}; f'
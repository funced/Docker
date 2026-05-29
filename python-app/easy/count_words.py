# Open the text file and read it
with open("story.txt", "r") as file:
    content = file.read()

# Count the words
words = content.split()
total_words = len(words)

print("---------------------------------")
print(f"Total words found in story.txt: {total_words}")
print("---------------------------------")


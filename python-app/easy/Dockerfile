#start with a clean, lightweight  python
FROM python:3.11-slim

#create workspace folder inside the docker
WORKDIR /my_docker_app

#Copy the python script into from your computer into the container
COPY count_words.py .

#Copy the text file from your computer into the container
COPY story.txt .

#Tell docker to run the script automatically when the container starts
CMD ["python","count_words.py"]

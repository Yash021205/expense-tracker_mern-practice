#!/bin/bash

echo "==================================="
echo "MERN + LOCAL MONGODB SETUP"
echo "==================================="

# UPDATE SYSTEM
sudo apt update && sudo apt upgrade -y

# INSTALL BASIC TOOLS
sudo apt install -y curl wget git build-essential

# INSTALL VS CODE
sudo snap install code --classic

# INSTALL NODE.JS v22
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs

echo "Node Version:"
node -v

echo "NPM Version:"
npm -v

# INSTALL MONGODB

# IMPORT GPG KEY
curl -fsSL https://pgp.mongodb.com/server-8.0.asc | \
sudo gpg -o /usr/share/keyrings/mongodb-server-8.0.gpg \
--dearmor

# ADD MONGODB REPOSITORY
echo "deb [ arch=amd64 signed-by=/usr/share/keyrings/mongodb-server-8.0.gpg ] https://repo.mongodb.org/apt/ubuntu noble/mongodb-org/8.0 multiverse" | \
sudo tee /etc/apt/sources.list.d/mongodb-org-8.0.list

# UPDATE AGAIN
sudo apt update

# INSTALL MONGODB
sudo apt install -y mongodb-org

# START MONGODB
sudo systemctl start mongod

# ENABLE AUTO START
sudo systemctl enable mongod

echo "MongoDB Status:"
sudo systemctl status mongod --no-pager

echo "==================================="
echo "SETUP COMPLETED SUCCESSFULLY"
echo "==================================="

echo ""
echo "Useful Commands:"
echo ""

echo "Start MongoDB:"
echo "sudo systemctl start mongod"

echo ""
echo "Check MongoDB Status:"
echo "sudo systemctl status mongod"

echo ""
echo "Open Mongo Shell:"
echo "mongosh"

echo ""
echo "Check Node Version:"
echo "node -v"

echo ""
echo "Check NPM Version:"
echo "npm -v"

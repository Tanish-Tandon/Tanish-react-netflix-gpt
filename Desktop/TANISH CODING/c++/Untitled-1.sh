export ANDROID_HOME=$HOME/tanishtandon/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/emulator

ssh-keygen -t rsa -b 4096 -C "tandontanish99@hmail.com"


pbccopy < ~/.ssh/id_rsa.pub
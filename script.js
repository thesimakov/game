{\rtf1\ansi\ansicpg1251\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;}
{\colortbl;\red255\green255\blue255;\red89\green138\blue67;\red24\green24\blue24;\red193\green193\blue193;
\red70\green137\blue204;\red140\green211\blue254;\red167\green197\blue152;\red212\green214\blue154;\red194\green126\blue101;
}
{\*\expandedcolortbl;;\cssrgb\c41569\c60000\c33333;\cssrgb\c12157\c12157\c12157;\cssrgb\c80000\c80000\c80000;
\cssrgb\c33725\c61176\c83922;\cssrgb\c61176\c86275\c99608;\cssrgb\c70980\c80784\c65882;\cssrgb\c86275\c86275\c66667;\cssrgb\c80784\c56863\c47059;
}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs24 \cf2 \cb3 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 // \uc0\u1043 \u1083 \u1086 \u1073 \u1072 \u1083 \u1100 \u1085 \u1099 \u1077  \u1087 \u1077 \u1088 \u1077 \u1084 \u1077 \u1085 \u1085 \u1099 \u1077 \cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf5 \strokec5 let\cf4 \strokec4  currentUser = \cf6 \strokec6 null\cf4 \strokec4 ;\
\cf5 \strokec5 let\cf4 \strokec4  bots = [];\
\cf5 \strokec5 let\cf4 \strokec4  balance = \cf7 \strokec7 0\cf4 \strokec4 ;\
\cf5 \strokec5 let\cf4 \strokec4  favorites = [];\
\
\pard\pardeftab720\partightenfactor0
\cf2 \strokec2 // \uc0\u1048 \u1085 \u1080 \u1094 \u1080 \u1072 \u1083 \u1080 \u1079 \u1072 \u1094 \u1080 \u1103  VK Bridge\cf4 \strokec4 \
vkBridge.\cf8 \strokec8 send\cf4 \strokec4 (\cf9 \strokec9 'VKWebAppInit'\cf4 \strokec4 ).\cf8 \strokec8 then\cf4 \strokec4 (() => \{\
    \cf8 \strokec8 initApp\cf4 \strokec4 ();\
\});\
\
\cf2 \strokec2 // \uc0\u1060 \u1091 \u1085 \u1082 \u1094 \u1080 \u1080 \cf4 \strokec4 \
\pard\pardeftab720\partightenfactor0
\cf5 \strokec5 function\cf4 \strokec4  \cf8 \strokec8 initApp\cf4 \strokec4 () \{\
    vkBridge.\cf8 \strokec8 send\cf4 \strokec4 (\cf9 \strokec9 'VKWebAppGetUserInfo'\cf4 \strokec4 ).\cf8 \strokec8 then\cf4 \strokec4 (\cf6 \strokec6 user\cf4 \strokec4  => \{\
        currentUser = user;\
        \cf8 \strokec8 loadFavorites\cf4 \strokec4 ();\
        \cf8 \strokec8 updateBalance\cf4 \strokec4 (balance);\
        \cf8 \strokec8 renderGameScreen\cf4 \strokec4 ();\
    \});\
\}\
\
\cf5 \strokec5 function\cf4 \strokec4  \cf8 \strokec8 showRegisterScreen\cf4 \strokec4 () \{\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'registerScreen'\cf4 \strokec4 ).classList.\cf8 \strokec8 remove\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'gameScreen'\cf4 \strokec4 ).classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'chatScreen'\cf4 \strokec4 ).classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'paymentWallModal'\cf4 \strokec4 ).classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'giftModal'\cf4 \strokec4 ).classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'profileScreen'\cf4 \strokec4 ).classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
\}\
\
\cf5 \strokec5 function\cf4 \strokec4  \cf8 \strokec8 showGameScreen\cf4 \strokec4 () \{\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'registerScreen'\cf4 \strokec4 ).classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'gameScreen'\cf4 \strokec4 ).classList.\cf8 \strokec8 remove\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'chatScreen'\cf4 \strokec4 ).classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'paymentWallModal'\cf4 \strokec4 ).classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'giftModal'\cf4 \strokec4 ).classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'profileScreen'\cf4 \strokec4 ).classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
\}\
\
\cf5 \strokec5 function\cf4 \strokec4  \cf8 \strokec8 showChatScreen\cf4 \strokec4 (\cf6 \strokec6 bot\cf4 \strokec4 ) \{\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'registerScreen'\cf4 \strokec4 ).classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'gameScreen'\cf4 \strokec4 ).classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'chatScreen'\cf4 \strokec4 ).classList.\cf8 \strokec8 remove\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'paymentWallModal'\cf4 \strokec4 ).classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'giftModal'\cf4 \strokec4 ).classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'profileScreen'\cf4 \strokec4 ).classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'chatScreen'\cf4 \strokec4 ).dataset.botId = bot.id;\
\}\
\
\cf5 \strokec5 function\cf4 \strokec4  \cf8 \strokec8 saveUserToStorage\cf4 \strokec4 (\cf6 \strokec6 user\cf4 \strokec4 ) \{\
    vkBridge.\cf8 \strokec8 send\cf4 \strokec4 (\cf9 \strokec9 'VKWebAppStorageSet'\cf4 \strokec4 , \{ \cf6 \strokec6 key\cf4 \strokec4 : \cf9 \strokec9 'currentUser'\cf4 \strokec4 , \cf6 \strokec6 value\cf4 \strokec4 : \cf6 \strokec6 JSON\cf4 \strokec4 .\cf8 \strokec8 stringify\cf4 \strokec4 (user) \});\
\}\
\
\cf5 \strokec5 function\cf4 \strokec4  \cf8 \strokec8 getUserFromStorage\cf4 \strokec4 (\cf6 \strokec6 userId\cf4 \strokec4 ) \{\
    \cf5 \strokec5 const\cf4 \strokec4  user = \cf6 \strokec6 JSON\cf4 \strokec4 .\cf8 \strokec8 parse\cf4 \strokec4 (vkBridge.\cf8 \strokec8 send\cf4 \strokec4 (\cf9 \strokec9 'VKWebAppStorageGet'\cf4 \strokec4 , \{ \cf6 \strokec6 keys\cf4 \strokec4 : [\cf9 \strokec9 'currentUser'\cf4 \strokec4 ] \}).\cf8 \strokec8 then\cf4 \strokec4 (\cf6 \strokec6 r\cf4 \strokec4  => r.value)[\cf7 \strokec7 0\cf4 \strokec4 ]);\
    \cf5 \strokec5 if\cf4 \strokec4  (user && user.id === userId) \{\
        currentUser = user;\
    \}\
    \cf5 \strokec5 return\cf4 \strokec4  currentUser;\
\}\
\
\cf5 \strokec5 function\cf4 \strokec4  \cf8 \strokec8 updateBalance\cf4 \strokec4 (\cf6 \strokec6 amount\cf4 \strokec4 ) \{\
    balance += amount;\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'balance'\cf4 \strokec4 ).innerText = \cf9 \strokec9 `\uc0\u1041 \u1072 \u1083 \u1072 \u1085 \u1089 : $\{balance\} \u1075 \u1086 \u1083 \u1086 \u1089 \u1086 \u1074 `\cf4 \strokec4 ;\
\}\
\
\cf5 \strokec5 function\cf4 \strokec4  \cf8 \strokec8 loadFavorites\cf4 \strokec4 () \{\
    favorites = \cf6 \strokec6 JSON\cf4 \strokec4 .\cf8 \strokec8 parse\cf4 \strokec4 (vkBridge.\cf8 \strokec8 send\cf4 \strokec4 (\cf9 \strokec9 'VKWebAppStorageGet'\cf4 \strokec4 , \{ \cf6 \strokec6 keys\cf4 \strokec4 : [\cf9 \strokec9 'favorites_'\cf4 \strokec4  + currentUser.id] \}).\cf8 \strokec8 then\cf4 \strokec4 (\cf6 \strokec6 r\cf4 \strokec4  => r.value)[\cf7 \strokec7 0\cf4 \strokec4 ]) || [];\
    \cf8 \strokec8 renderFavoritesList\cf4 \strokec4 ();\
\}\
\
\cf5 \strokec5 function\cf4 \strokec4  \cf8 \strokec8 addToFavorites\cf4 \strokec4 (\cf6 \strokec6 bot\cf4 \strokec4 ) \{\
    \cf5 \strokec5 if\cf4 \strokec4  (!favorites.\cf8 \strokec8 includes\cf4 \strokec4 (bot)) \{\
        favorites.\cf8 \strokec8 push\cf4 \strokec4 (bot);\
        vkBridge.\cf8 \strokec8 send\cf4 \strokec4 (\cf9 \strokec9 'VKWebAppStorageSet'\cf4 \strokec4 , \{ \cf6 \strokec6 key\cf4 \strokec4 : \cf9 \strokec9 'favorites_'\cf4 \strokec4  + currentUser.id, \cf6 \strokec6 value\cf4 \strokec4 : \cf6 \strokec6 JSON\cf4 \strokec4 .\cf8 \strokec8 stringify\cf4 \strokec4 (favorites) \});\
        \cf8 \strokec8 renderFavoritesList\cf4 \strokec4 ();\
    \}\
\}\
\
\cf5 \strokec5 function\cf4 \strokec4  \cf8 \strokec8 renderFavoritesList\cf4 \strokec4 () \{\
    \cf5 \strokec5 const\cf4 \strokec4  favoritesList = \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'favoritesList'\cf4 \strokec4 );\
    favoritesList.innerHTML = \cf9 \strokec9 ''\cf4 \strokec4 ;\
    favorites.\cf8 \strokec8 forEach\cf4 \strokec4 (\cf6 \strokec6 bot\cf4 \strokec4  => \{\
        \cf5 \strokec5 const\cf4 \strokec4  li = \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 createElement\cf4 \strokec4 (\cf9 \strokec9 'li'\cf4 \strokec4 );\
        li.classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'favoritesList__item'\cf4 \strokec4 );\
        li.innerHTML = \cf9 \strokec9 `\
            <div class="avatar">\
                <img src="$\{bot.avatar\}" alt="$\{bot.name\}">\
            </div>\
            <div class="name">$\{bot.name\}</div>\
            <button onclick="addToFavorites($\{\cf8 \strokec8 JSON\cf9 \strokec9 .stringify(bot)\})">\uc0\u1053 \u1072 \u1087 \u1080 \u1089 \u1072 \u1090 \u1100 </button>\
        `\cf4 \strokec4 ;\
        favoritesList.\cf8 \strokec8 appendChild\cf4 \strokec4 (li);\
    \});\
\}\
\
\cf5 \strokec5 function\cf4 \strokec4  \cf8 \strokec8 renderGameScreen\cf4 \strokec4 () \{\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'chatScreen'\cf4 \strokec4 ).classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
    \cf5 \strokec5 const\cf4 \strokec4  gameScreen = \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'gameScreen'\cf4 \strokec4 );\
    gameScreen.innerHTML = \cf9 \strokec9 `\
        <div class="header">\
            <h1>\uc0\u1048 \u1075 \u1088 \u1072 </h1>\
            <button onclick="showChatScreen($\{\cf8 \strokec8 JSON\cf9 \strokec9 .stringify(bots[\cf7 \strokec7 0\cf9 \strokec9 ])\})">\uc0\u1053 \u1072 \u1095 \u1072 \u1090 \u1100  \u1080 \u1075 \u1088 \u1091 </button>\
        </div>\
        <ul class="chatMessages"></ul>\
    `\cf4 \strokec4 ;\
\}\
\
\cf5 \strokec5 function\cf4 \strokec4  \cf8 \strokec8 renderChatScreen\cf4 \strokec4 () \{\
    \cf5 \strokec5 const\cf4 \strokec4  chatScreen = \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'chatScreen'\cf4 \strokec4 );\
    chatScreen.innerHTML = \cf9 \strokec9 `\
        <div class="header">\
            <h1>\uc0\u1063 \u1072 \u1090  \u1089  $\{bots[\cf5 \strokec5 document\cf9 \strokec9 .getElementById('chatScreen').dataset.botId].name\}</h1>\
        </div>\
        <ul class="chatMessages"></ul>\
    `\cf4 \strokec4 ;\
\}\
\
\cf5 \strokec5 function\cf4 \strokec4  \cf8 \strokec8 sendMessage\cf4 \strokec4 () \{\
    \cf5 \strokec5 const\cf4 \strokec4  messageInput = \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'messageInput'\cf4 \strokec4 );\
    \cf5 \strokec5 const\cf4 \strokec4  chatMessages = \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 querySelector\cf4 \strokec4 (\cf9 \strokec9 '.chatMessages'\cf4 \strokec4 );\
    \cf5 \strokec5 const\cf4 \strokec4  bot = bots.\cf8 \strokec8 find\cf4 \strokec4 (\cf6 \strokec6 b\cf4 \strokec4  => b.id === \cf8 \strokec8 parseInt\cf4 \strokec4 (\cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'chatScreen'\cf4 \strokec4 ).dataset.botId));\
    \cf5 \strokec5 if\cf4 \strokec4  (bot) \{\
        \cf5 \strokec5 const\cf4 \strokec4  li = \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 createElement\cf4 \strokec4 (\cf9 \strokec9 'li'\cf4 \strokec4 );\
        li.classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'user'\cf4 \strokec4 );\
        li.innerHTML = \cf9 \strokec9 `\
            <div class="avatar">\
                <img src="$\{bot.avatar\}" alt="$\{bot.name\}">\
            </div>\
            <div>$\{messageInput.value\}</div>\
        `\cf4 \strokec4 ;\
        chatMessages.\cf8 \strokec8 appendChild\cf4 \strokec4 (li);\
        messageInput.value = \cf9 \strokec9 ''\cf4 \strokec4 ;\
    \}\
\}\
\
\cf5 \strokec5 function\cf4 \strokec4  \cf8 \strokec8 showPaymentWallModal\cf4 \strokec4 () \{\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'paymentWallModal'\cf4 \strokec4 ).classList.\cf8 \strokec8 remove\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
\}\
\
\cf5 \strokec5 function\cf4 \strokec4  \cf8 \strokec8 hidePaymentWallModal\cf4 \strokec4 () \{\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'paymentWallModal'\cf4 \strokec4 ).classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
\}\
\
\cf5 \strokec5 function\cf4 \strokec4  \cf8 \strokec8 makePayment\cf4 \strokec4 (\cf6 \strokec6 amount\cf4 \strokec4 ) \{\
    \cf5 \strokec5 if\cf4 \strokec4  (balance >= amount) \{\
        balance -= amount;\
        \cf8 \strokec8 updateBalance\cf4 \strokec4 (balance);\
        \cf8 \strokec8 showGiftModal\cf4 \strokec4 ();\
    \} \cf5 \strokec5 else\cf4 \strokec4  \{\
        \cf8 \strokec8 alert\cf4 \strokec4 (\cf9 \strokec9 '\uc0\u1053 \u1077 \u1076 \u1086 \u1089 \u1090 \u1072 \u1090 \u1086 \u1095 \u1085 \u1086  \u1075 \u1086 \u1083 \u1086 \u1089 \u1086 \u1074 '\cf4 \strokec4 );\
    \}\
\}\
\
\cf5 \strokec5 function\cf4 \strokec4  \cf8 \strokec8 showGiftModal\cf4 \strokec4 () \{\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'giftModal'\cf4 \strokec4 ).classList.\cf8 \strokec8 remove\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
\}\
\
\cf5 \strokec5 function\cf4 \strokec4  \cf8 \strokec8 hideGiftModal\cf4 \strokec4 () \{\
    \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'giftModal'\cf4 \strokec4 ).classList.\cf8 \strokec8 add\cf4 \strokec4 (\cf9 \strokec9 'hidden'\cf4 \strokec4 );\
\}\
\
\cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'registerScreen'\cf4 \strokec4 ).\cf8 \strokec8 addEventListener\cf4 \strokec4 (\cf9 \strokec9 'submit'\cf4 \strokec4 , \cf6 \strokec6 event\cf4 \strokec4  => \{\
    event.\cf8 \strokec8 preventDefault\cf4 \strokec4 ();\
    \cf5 \strokec5 const\cf4 \strokec4  username = \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'username'\cf4 \strokec4 ).value;\
    \cf5 \strokec5 const\cf4 \strokec4  avatar = \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'avatar'\cf4 \strokec4 ).value;\
    \cf5 \strokec5 const\cf4 \strokec4  bot = \{ \cf6 \strokec6 id\cf4 \strokec4 : bots.length + \cf7 \strokec7 1\cf4 \strokec4 , \cf6 \strokec6 name\cf4 \strokec4 : username, avatar \};\
    bots.\cf8 \strokec8 push\cf4 \strokec4 (bot);\
    \cf8 \strokec8 saveUserToStorage\cf4 \strokec4 (currentUser);\
    \cf8 \strokec8 showGameScreen\cf4 \strokec4 ();\
\});\
\
\cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'chatScreen'\cf4 \strokec4 ).\cf8 \strokec8 addEventListener\cf4 \strokec4 (\cf9 \strokec9 'submit'\cf4 \strokec4 , \cf6 \strokec6 event\cf4 \strokec4  => \{\
    event.\cf8 \strokec8 preventDefault\cf4 \strokec4 ();\
    \cf8 \strokec8 sendMessage\cf4 \strokec4 ();\
\});\
\
\cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'paymentWallModal'\cf4 \strokec4 ).\cf8 \strokec8 addEventListener\cf4 \strokec4 (\cf9 \strokec9 'click'\cf4 \strokec4 , \cf6 \strokec6 event\cf4 \strokec4  => \{\
    \cf5 \strokec5 if\cf4 \strokec4  (event.target === \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'paymentWallModal'\cf4 \strokec4 )) \{\
        \cf8 \strokec8 hidePaymentWallModal\cf4 \strokec4 ();\
    \}\
\});\
\
\cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'giftModal'\cf4 \strokec4 ).\cf8 \strokec8 addEventListener\cf4 \strokec4 (\cf9 \strokec9 'click'\cf4 \strokec4 , \cf6 \strokec6 event\cf4 \strokec4  => \{\
    \cf5 \strokec5 if\cf4 \strokec4  (event.target === \cf5 \strokec5 document\cf4 \strokec4 .\cf8 \strokec8 getElementById\cf4 \strokec4 (\cf9 \strokec9 'giftModal'\cf4 \strokec4 )) \{\
        \cf8 \strokec8 hideGiftModal\cf4 \strokec4 ();\
    \} \cf5 \strokec5 else\cf4 \strokec4  \cf5 \strokec5 if\cf4 \strokec4  (event.target.classList.\cf8 \strokec8 contains\cf4 \strokec4 (\cf9 \strokec9 'giftOption'\cf4 \strokec4 )) \{\
        \cf5 \strokec5 const\cf4 \strokec4  amount = \cf8 \strokec8 parseInt\cf4 \strokec4 (event.target.dataset.amount);\
        \cf8 \strokec8 makePayment\cf4 \strokec4 (amount);\
        \cf8 \strokec8 hideGiftModal\cf4 \strokec4 ();\
    \}\
\});}
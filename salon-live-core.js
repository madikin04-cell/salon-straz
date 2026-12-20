document.getElementById('pilotApp').innerHTML = "\n\n    <div class=\"sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md text-white border-b border-slate-700 shadow-lg\">\n        <div class=\"max-w-4xl mx-auto px-3 py-2.5 flex items-center justify-between gap-2\">\n            <div class=\"flex items-center gap-2 text-xs sm:text-sm font-medium text-pink-200\">\n                <span class=\"inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse\"></span>\n                <span id=\"navSalonName\" class=\"font-bold\">Мой визит</span>\n            </div>\n            <div class=\"flex items-center gap-1.5 bg-slate-800 p-1 rounded-xl border border-slate-700\">\n                <button id=\"navBtnClient\" onclick=\"navigateTo('client')\" class=\"px-3 py-1.5 rounded-lg text-xs font-semibold transition-all bg-pink-600 text-white shadow\">📱 Запись</button>\n                <button id=\"navBtnAuth\" onclick=\"navigateTo('auth')\" class=\"px-3 py-1.5 rounded-lg text-xs font-semibold transition-all text-slate-300 hover:text-white flex items-center gap-1.5\">\n                    <span id=\"navAuthLabel\">🔑 Вход</span>\n                    <span id=\"navAdminBadge\" class=\"hidden px-1.5 py-0.2 text-[10px] bg-amber-400 text-slate-950 font-extrabold rounded-full\">0</span>\n                </button>\n            </div>\n        </div>\n    </div>\n\n    <!-- ========================================================== -->\n    <!-- 1. ЭКРАН КЛИЕНТА                                           -->\n    <!-- ========================================================== -->\n    <div id=\"viewClient\" class=\"max-w-md mx-auto mt-4 sm:mt-6 px-2 sm:px-0\">\n        <div class=\"bg-white rounded-[2rem] shadow-2xl border-4 border-slate-800 overflow-hidden relative min-h-[760px] flex flex-col\">\n            <div class=\"flex-1 flex flex-col bg-slate-50 overflow-y-auto\">\n                <div class=\"strass-gradient text-white p-5 relative overflow-hidden\">\n                    <div class=\"absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white/10 blur-xl\"></div>\n                    <div class=\"absolute right-6 top-4 text-pink-200/70 text-xl sparkle-icon\">✦</div>\n                    <div class=\"flex items-start justify-between relative z-10\">\n                        <div>\n                            <div class=\"inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-pink-100 mb-2\">\n                                <i class=\"fa-regular fa-clock\"></i> <span id=\"heroWorkHours\">08:00 – 21:00</span>\n                            </div>\n                            <h1 id=\"heroSalonName\" class=\"text-2xl font-extrabold tracking-tight\">МОЙ ВИЗИТ</h1>\n                        </div>\n                    </div>\n                    \n                    <div id=\"clientActiveBookingBanner\" class=\"hidden mt-4 bg-white/95 text-slate-800 rounded-xl p-2.5 shadow-md flex items-center justify-between\">\n                        <div class=\"flex items-center gap-2.5\">\n                            <div class=\"w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold\"><i class=\"fa-solid fa-check\"></i></div>\n                            <div class=\"text-xs\">\n                                <div class=\"font-bold text-slate-900\" id=\"bannerBookingTitle\">Вы записаны!</div>\n                                <div class=\"text-slate-500 text-[11px]\" id=\"bannerBookingSub\">Ждем вас в салоне</div>\n                            </div>\n                        </div>\n                    </div>\n\n                    <div id=\"salonInactiveBanner\" class=\"hidden mt-4 bg-rose-50 text-rose-900 rounded-xl p-3 shadow-md border border-rose-200 text-xs font-semibold\">\n                        ⛔ Онлайн-запись в этот салон временно приостановлена.\n                    </div>\n                </div>\n\n                <div class=\"bg-white border-b border-slate-200 px-3 py-2.5 sticky top-0 z-20 shadow-xs\">\n                    <div class=\"flex flex-wrap items-center gap-1.5\" id=\"categoryTabs\"></div>\n                </div>\n                <div class=\"bg-white border-b border-slate-100 px-4 py-3\">\n                    <div class=\"flex items-center justify-between mb-2\">\n                        <span class=\"text-[11px] font-bold uppercase text-slate-500\">День записи:</span>\n                        <span class=\"text-[11px] font-bold text-pink-700\" id=\"clientSelectedDateTitle\">Сегодня</span>\n                    </div>\n                    <div id=\"clientMainDateStrip\" class=\"flex gap-1.5 overflow-x-auto no-scrollbar pb-1\"></div>\n                </div>\n                <div class=\"px-4 pt-3.5 pb-1\">\n                    <div class=\"flex items-center justify-between mb-2\">\n                        <h2 class=\"text-xs font-bold uppercase text-slate-400\">Выберите мастера</h2><button type=\"button\" id=\"clientAllMasters\" class=\"px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-200 bg-white\" onclick=\"selectClientMaster(null)\">Все мастера</button>\n                    </div>\n                    <div id=\"mastersHorizontalList\" class=\"flex gap-3 overflow-x-auto no-scrollbar pb-3\"></div>\n                </div>\n                <div id=\"clientMasterHint\" class=\"px-4 pt-2 text-sm font-bold text-slate-700\" aria-live=\"polite\"></div><div class=\"p-4 space-y-3 flex-1\" id=\"servicesListContainer\"></div>\n            </div>\n\n            <!-- МОДАЛЬНОЕ ОКНО ЗАПИСИ -->\n            <div id=\"bookingModal\" class=\"hidden absolute inset-0 z-40 bg-slate-900/60 backdrop-blur-xs flex flex-col justify-end\">\n                <div class=\"bg-white rounded-t-3xl max-h-[92%] flex flex-col shadow-2xl animate-slide-up overflow-hidden\">\n                    <div class=\"px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-pink-50 to-purple-50\">\n                        <div>\n                            <span class=\"text-[10px] font-bold text-pink-700 uppercase\" id=\"modalCategoryBadge\">КАТЕГОРИЯ</span>\n                            <h3 class=\"text-sm font-extrabold text-slate-900\" id=\"modalServiceTitle\">Услуга</h3>\n                        </div>\n                        <button onclick=\"closeBookingModal()\" class=\"w-8 h-8 rounded-full bg-white text-slate-500 hover:bg-slate-100 flex items-center justify-center\">\n                            <i class=\"fa-solid fa-xmark\"></i>\n                        </button>\n                    </div>\n\n                    <div class=\"p-4 sm:p-5 overflow-y-auto space-y-4 flex-1\">\n                        <div>\n                            <div class=\"flex items-center justify-between mb-2\">\n                                <label class=\"text-xs font-bold text-slate-700\">1. День:</label>\n                                <span class=\"text-[11px] font-bold text-pink-700\" id=\"modalSelectedDateBadge\">Сегодня</span>\n                            </div>\n                            <div id=\"modalDateSelector\" class=\"flex gap-2 overflow-x-auto no-scrollbar pb-1\"></div>\n                        </div>\n                        <div>\n                            <label class=\"block text-xs font-bold text-slate-700 mb-2\">2. Мастер (выберите для точного расчета цены):</label>\n                            <div id=\"modalMastersSelector\" class=\"grid grid-cols-2 gap-2\"></div>\n                        </div>\n                        <div>\n                            <div class=\"flex items-center justify-between mb-2\">\n                                <label class=\"text-xs font-bold text-slate-700\">3. Свободные часы (08:00 – 21:00):</label>\n                                <span class=\"text-[11px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md\" id=\"modalDurationHint\">1 ч.</span>\n                            </div>\n                            <div id=\"modalTimeSlots\" class=\"grid grid-cols-3 gap-2\"></div>\n                        </div>\n                        <div class=\"bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 space-y-2.5\">\n                           <label class=\"block text-xs font-bold text-slate-700\">4. Контактные данные:</label>\n                            \n                            <input type=\"text\" id=\"clientNameInput\" placeholder=\"Ваше имя\" class=\"w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:border-pink-600\">\n                            \n                            <input type=\"tel\" id=\"clientPhoneInput\" placeholder=\"+7 (999) 0000 000\" value=\"+7 (9\" \n    oninput=\"let d=this.value.replace(/\\D/g,''); if(d.startsWith('7')||d.startsWith('8')) d=d.substring(1); if(d.length>0 && d[0]!=='9') d='9'+d; d=d.substring(0,10); this.value='+7 ('+(d.length>0?d.substring(0,3):'')+(d.length>3?') '+d.substring(3,7):'')+(d.length>7?' '+d.substring(7,10):''); if(typeof updateLoyaltyUI === 'function') updateLoyaltyUI();\" \n    class=\"w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:border-pink-600\">\n                            \n                            <div id=\"loyaltyWidgetContainer\" class=\"hidden bg-white p-3.5 rounded-xl border border-pink-200 mt-3 shadow-sm\"></div>\n                            \n                            <p id=\"bookingErrorMsg\" class=\"hidden text-xs text-rose-600 font-semibold\"></p>\n                        </div>\n                    </div>\n\n                    <div class=\"p-4 border-t border-slate-100 bg-white flex items-center justify-between gap-3\">\n                        <div>\n                            <div class=\"text-[11px] text-slate-400\">Стоимость у мастера:</div>\n                            <div class=\"text-lg font-extrabold text-slate-900\" id=\"modalTotalPrice\">0 ₽</div>\n                        </div>\n                        <button id=\"btnSubmitBooking\" onclick=\"submitBooking()\" class=\"flex-1 py-3.5 px-5 rounded-xl strass-gradient text-white font-bold text-sm shadow-lg hover:opacity-95 transition flex items-center justify-center gap-2\">\n                            <span>Подтвердить запись</span><i class=\"fa-solid fa-check\"></i>\n                        </button>\n                    </div>\n                </div>\n            </div>\n\n            <!-- МОДАЛЬНОЕ ОКНО ПРОФИЛЯ МАСТЕРА (ТОЛЬКО ЧТЕНИЕ ОТЗЫВОВ) -->\n            <div id=\"masterProfileModal\" class=\"hidden absolute inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex flex-col justify-end\">\n                <div class=\"bg-white rounded-t-3xl max-h-[92%] flex flex-col shadow-2xl animate-slide-up overflow-hidden\">\n                    <div class=\"px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-pink-50 to-purple-50\">\n                        <h3 class=\"text-sm font-extrabold text-slate-900\">Профиль мастера</h3>\n                        <button onclick=\"closeMasterProfileModal()\" class=\"w-8 h-8 rounded-full bg-white text-slate-500 hover:bg-slate-100 flex items-center justify-center transition\">\n                            <i class=\"fa-solid fa-xmark\"></i>\n                        </button>\n                    </div>\n                    \n                    <div class=\"p-5 overflow-y-auto space-y-5 flex-1 bg-slate-50/50\">\n                        <!-- Шапка профиля -->\n                        <div class=\"flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100\">\n                            <img id=\"mpAvatar\" src=\"\" class=\"hidden w-20 h-20 rounded-full object-cover border-2 border-pink-200 shadow-md\">\n                            <div id=\"mpAvatarFallback\" class=\"hidden w-20 h-20 rounded-full bg-pink-600 text-white font-extrabold text-2xl flex items-center justify-center shadow-md\"></div>\n                            \n                            <div>\n                                <h2 class=\"text-xl font-extrabold text-slate-900 leading-tight\" id=\"mpName\">Имя</h2>\n                                <div class=\"text-xs font-bold text-pink-700 bg-pink-50 inline-block px-2.5 py-0.5 rounded-full mt-1.5\" id=\"mpRole\">Должность</div>\n                                <div class=\"flex items-center gap-1.5 mt-2 text-amber-400 text-sm\">\n                                    <i class=\"fa-solid fa-star\"></i>\n                                    <span class=\"font-extrabold text-slate-800\" id=\"mpRating\">5.0</span>\n                                    <span class=\"text-slate-500 text-xs font-medium\" id=\"mpReviewsCount\">(0 отзывов)</span>\n                                </div>\n                            </div>\n                        </div>\n\n                        <!-- Список отзывов -->\n                        <div>\n                            <h4 class=\"text-xs font-extrabold text-slate-800 uppercase mb-3 ml-1\">Отзывы клиентов:</h4>\n                            <div id=\"mpReviewsList\" class=\"space-y-3\">\n                                <!-- Здесь будут отзывы -->\n                            </div>\n                        </div>\n                    </div>\n                </div>\n            </div>\n\n        </div>\n    </div>\n\n    <!-- ========================================================== -->\n    <!-- 2. ЕДИНОЕ ОКНО АВТОРИЗАЦИИ                                -->\n    <!-- ========================================================== -->\n    <div id=\"viewAuth\" class=\"hidden max-w-sm mx-auto mt-10 px-4\">\n        <div class=\"bg-white rounded-3xl p-6 shadow-xl border border-slate-200\">\n            <div class=\"text-center mb-6\">\n                <div class=\"w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center mx-auto text-2xl mb-3 shadow-sm\"><i class=\"fa-solid fa-key text-pink-400\"></i></div>\n                <h2 class=\"text-xl font-extrabold text-slate-900\">Вход в систему</h2>\n            </div>\n            <div class=\"space-y-4\">\n                <input type=\"text\" id=\"authLoginInput\" placeholder=\"Email админа или логин мастера\" class=\"w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:border-pink-600 font-medium\">\n                <input type=\"password\" id=\"authPassInput\" placeholder=\"Пароль\" class=\"w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:border-pink-600 font-medium\">\n                <p id=\"authErrorMsg\" class=\"hidden text-xs text-rose-600 font-semibold text-center\"></p>\n                <button type=\"button\" id=\"btnSubmitAuth\" onclick=\"handleUnifiedLogin()\" class=\"w-full py-3.5 rounded-xl bg-slate-900 text-white font-bold text-sm shadow-lg hover:bg-slate-800 transition flex items-center justify-center gap-2\">\n                    <span>Войти</span><i class=\"fa-solid fa-arrow-right-to-bracket text-pink-400\"></i>\n                </button>\n            </div>\n        </div>\n    </div>\n\n    <!-- ========================================================== -->\n    <!-- 3. ЛИЧНЫЙ КАБИНЕТ МАСТЕРА                                  -->\n    <!-- ========================================================== -->\n    <div id=\"viewMasterLK\" class=\"hidden max-w-xl mx-auto mt-6 px-3 space-y-6\">\n        <div class=\"bg-white rounded-2xl p-4 shadow-md border border-slate-200 flex items-center justify-between\">\n            <div class=\"flex items-center gap-3\">\n                <div id=\"masterDashAvatar\" class=\"w-12 h-12 rounded-full bg-pink-600 text-white font-extrabold text-base flex items-center justify-center shadow-md\">М</div>\n                <div>\n                    <div class=\"text-base font-extrabold text-slate-900\" id=\"masterDashName\">Мастер</div>\n                    <div class=\"text-xs text-slate-500\" id=\"masterDashRole\">Специализация</div>\n                </div>\n            </div>\n            <div class=\"flex gap-2\">\n                <button onclick=\"fetchMasterBookings()\" class=\"px-3 py-1.5 rounded-lg text-xs font-bold bg-pink-50 text-pink-700 hover:bg-pink-100\">🔄</button>\n                <button onclick=\"logoutSession()\" class=\"px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-600 hover:bg-slate-200\">Выход</button>\n            </div>\n        </div>\n\n        <div class=\"bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4\">\n            <div class=\"relative w-16 h-16 shrink-0\">\n                <img id=\"masterProfileAvatar\" src=\"https://ui-avatars.com/api/?name=М&background=fce7f3&color=be185d\" class=\"w-16 h-16 rounded-full object-cover border-2 border-pink-100 shadow-sm\" alt=\"Аватар\">\n                <div id=\"photoUploadSpinner\" class=\"hidden absolute inset-0 bg-white/80 rounded-full flex items-center justify-center\">\n                    <i class=\"fa-solid fa-spinner fa-spin text-pink-600 text-xl\"></i>\n                </div>\n            </div>\n            <div>\n                <h4 class=\"text-sm font-extrabold text-slate-800 mb-1\">Фотография профиля</h4>\n                <input type=\"file\" id=\"masterPhotoUploadInput\" accept=\"image/*\" class=\"hidden\" onchange=\"handleMasterPhotoUpload(event)\">\n                <button onclick=\"document.getElementById('masterPhotoUploadInput').click()\" class=\"px-4 py-2 bg-pink-50 text-pink-700 hover:bg-pink-100 text-xs font-bold rounded-xl transition shadow-sm border border-pink-100\">\n                    <i class=\"fa-solid fa-camera mr-1.5\"></i>Выбрать фото\n                </button>\n                <div class=\"text-[10px] font-medium text-slate-400 mt-1.5\">Формат JPG или PNG</div>\n            </div>\n        </div>\n\n        <div class=\"grid grid-cols-2 gap-3\">\n            <div class=\"bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs text-center\">\n                <div class=\"text-[11px] text-slate-500 font-medium\">Активных записей</div>\n                <div class=\"text-xl font-extrabold text-pink-700 mt-0.5\" id=\"masterStatActiveCount\">0</div>\n            </div>\n            <div class=\"bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs text-center\">\n                <div class=\"text-[11px] text-slate-500 font-medium\">Выручка (выполнено)</div>\n                <div class=\"text-xl font-extrabold text-emerald-700 mt-0.5\" id=\"masterStatEarnedSum\">0 ₽</div>\n            </div>\n        </div>\n\n        <div class=\"bg-white rounded-2xl p-5 shadow-md border border-slate-200 space-y-3\">\n            <h3 class=\"text-sm font-extrabold text-slate-900 flex items-center gap-2\">\n                <i class=\"fa-solid fa-bell text-pink-600\"></i><span>Уведомления в мессенджер</span>\n            </h3>\n            <p class=\"text-[10px] text-slate-500\">Укажите свой ID в MAX/Telegram, чтобы бот присылал оповещения о клиентах.</p>\n            <div class=\"flex gap-2\">\n                <input type=\"text\" id=\"mChatIdInput\" placeholder=\"Например: 104523991\" class=\"flex-1 px-3 py-2 text-xs border border-slate-300 rounded-xl font-bold bg-slate-50\">\n                <button onclick=\"saveMasterChatId()\" class=\"px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl shadow hover:bg-slate-800 transition\">Сохранить ID</button>\n            </div>\n        </div>\n\n        <div class=\"bg-white rounded-2xl p-5 shadow-md border border-slate-200 space-y-4\">\n            <div class=\"flex items-center justify-between border-b border-slate-100 pb-3\">\n                <div>\n                    <h3 class=\"text-sm font-extrabold text-slate-900 flex items-center gap-2\">\n                        <i class=\"fa-solid fa-tags text-pink-600\"></i><span>Мои услуги и цены</span>\n                    </h3>\n                    <p class=\"text-[11px] text-slate-500\">Меняйте цены и добавляйте новые услуги. Они сразу появятся у клиентов.</p>\n                </div>\n            </div>\n            <div id=\"masterServicesEditorList\" class=\"space-y-2\"></div>\n            <div class=\"bg-slate-50 p-3 rounded-xl border border-slate-200 mt-3 space-y-2\">\n                <div class=\"text-xs font-bold text-slate-700 mb-1\">+ Добавить новую услугу:</div>\n                <div class=\"grid grid-cols-2 gap-2\">\n                    <input type=\"text\" id=\"mNewSvcTitle\" placeholder=\"Название (напр. Стрижка)\" class=\"px-3 py-1.5 text-xs border border-slate-300 rounded-lg\">\n                    <select id=\"mNewSvcCat\" class=\"px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white\">\n                        <option value=\"ВОЛОСЫ\">💇‍♀️ Волосы</option>\n                        <option value=\"НОГТИ\">💅 Ногти</option>\n                        <option value=\"ЛИЦО_ТЕЛО\">🧖‍♀️ Лицо и Тело</option>\n                        <option value=\"БРОВИ_РЕСНИЦЫ\">👁️ Брови и Ресницы</option>\n                        <option value=\"ПИРСИНГ\">💎 Пирсинг</option>\n                    </select>\n                </div>\n                <div class=\"grid grid-cols-3 gap-2\">\n                    <input type=\"number\" id=\"mNewSvcPrice\" placeholder=\"Цена ₽\" class=\"px-3 py-1.5 text-xs border border-slate-300 rounded-lg\">\n                    <select id=\"mNewSvcHours\" class=\"px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white\">\n                        <option value=\"1\">1 час</option>\n                        <option value=\"2\">2 часа</option>\n                        <option value=\"3\">3 часа</option>\n                    </select>\n                    <button onclick=\"addServiceToMasterProfile()\" class=\"px-3 py-1.5 bg-emerald-600 text-white text-xs font-bold rounded-lg hover:bg-emerald-700\">Добавить</button>\n                </div>\n            </div>\n            <button onclick=\"saveMasterServicesToSupabase()\" class=\"w-full py-2.5 rounded-xl strass-gradient text-white text-xs font-bold shadow hover:opacity-95 transition flex items-center justify-center gap-2\">\n                <i class=\"fa-solid fa-floppy-disk\"></i><span>Сохранить прайс-лист в базе</span>\n            </button>\n        </div>\n\n        <div class=\"bg-white rounded-2xl p-5 shadow-md border border-slate-200 space-y-4\">\n            <div class=\"flex items-center justify-between border-b border-slate-100 pb-3\">\n                <h3 class=\"text-sm font-extrabold text-slate-900\"><i class=\"fa-solid fa-calendar-day text-pink-600 mr-2\"></i>График и перерывы</h3>\n            </div>\n            <div>\n                <div class=\"flex items-center justify-between text-xs font-bold mb-2\">\n                    <span class=\"text-slate-600\">Выберите день:</span><span id=\"masterSelectedDateTitle\" class=\"text-pink-700 font-extrabold\">Сегодня</span>\n                </div>\n                <div id=\"masterDateStrip\" class=\"flex gap-1.5 overflow-x-auto no-scrollbar pb-1\"></div>\n            </div>\n            <div class=\"p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3\">\n                <div class=\"flex justify-between gap-2\">\n                    <div class=\"text-xs font-extrabold text-slate-900\" id=\"masterDayStatusText\">Статус: В смене</div>\n                    <button id=\"btnToggleMasterDayOff\" onclick=\"toggleCurrentMasterDayOff()\" class=\"px-3 py-1.5 rounded-xl text-xs font-extrabold transition shadow-xs bg-rose-50 text-rose-700 border border-rose-200\">⛔ Поставить выходной</button>\n                </div>\n                <div id=\"masterHoursBlock\">\n                    <div class=\"text-[11px] font-bold text-slate-600 mb-1.5\">Часы работы (кликните, чтобы заблокировать час):</div>\n                    <div id=\"masterHoursGrid\" class=\"grid grid-cols-3 sm:grid-cols-4 gap-1.5\"></div>\n                </div>\n            </div>\n        </div>\n\n        <div class=\"bg-white rounded-2xl p-5 shadow-md border border-slate-200 space-y-3\">\n            <div class=\"flex items-center justify-between pb-2 border-b border-slate-100\">\n                <h3 class=\"text-sm font-extrabold text-slate-900\"><i class=\"fa-regular fa-calendar-check text-pink-600 mr-2\"></i>Мои клиенты</h3>\n                <div class=\"flex gap-1 text-[11px]\">\n                    <button onclick=\"filterMasterList('TODAY')\" id=\"btnMFilterToday\" class=\"px-2.5 py-1 rounded-lg font-bold bg-pink-600 text-white\">Сегодня</button>\n                    <button onclick=\"filterMasterList('ALL')\" id=\"btnMFilterAll\" class=\"px-2.5 py-1 rounded-lg font-bold bg-slate-100 text-slate-600\">Все</button>\n                </div>\n            </div>\n            <div id=\"masterBookingsList\" class=\"divide-y divide-slate-100\"></div>\n        </div>\n    </div>\n\n    <!-- ========================================================== -->\n    <!-- 4. ПАНЕЛЬ АДМИНИСТРАТОРА                                   -->\n    <!-- ========================================================== -->\n    <div id=\"viewAdmin\" class=\"hidden max-w-4xl mx-auto mt-6 px-3 sm:px-6 space-y-6\">\n        <div class=\"bg-white rounded-2xl p-5 shadow-md border border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4\">\n            <div>\n                <div class=\"inline-flex items-center gap-1.5 text-xs font-bold text-pink-700 bg-pink-50 px-2.5 py-1 rounded-full mb-1\">\n                    <i class=\"fa-solid fa-crown\"></i> <span id=\"adminSalonBadge\">Панель управления салоном</span>\n                </div>\n                <h2 class=\"text-xl font-extrabold text-slate-900\">Сотрудники и заявки</h2>\n            </div>\n            <div class=\"flex gap-2\">\n                <button onclick=\"fetchAdminData()\" class=\"px-3 py-2 rounded-lg text-xs font-bold bg-blue-50 text-blue-700\">🔄 Обновить</button>\n                <button onclick=\"logoutSession()\" class=\"px-3 py-2 rounded-lg text-xs font-bold bg-slate-100 text-slate-600\">Выход</button>\n            </div>\n        </div>\n\n        <!-- ПАНЕЛЬ СУПЕРАДМИНА SaaS (ВИДНА ТОЛЬКО ВЛАДЕЛЬЦУ ПЛАТФОРМЫ) -->\n        <div id=\"superadminSection\" class=\"hidden bg-slate-900 text-white rounded-2xl shadow-xl border border-slate-700 overflow-hidden\">\n            <button onclick=\"toggleSuperadminSection()\" class=\"w-full p-5 flex items-center justify-between bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 hover:bg-slate-800 transition\">\n                <div class=\"flex items-center gap-3\">\n                    <div class=\"w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-sm font-black\">\n                        <i class=\"fa-solid fa-building\"></i>\n                    </div>\n                    <div class=\"text-left\">\n                        <h3 class=\"text-base font-extrabold text-white flex items-center gap-2\">\n                            <span>Суперадминка SaaS (Все салоны)</span>\n                            <span id=\"superadminSalonsCount\" class=\"px-2 py-0.5 text-[10px] rounded-full bg-amber-400 text-slate-950 font-extrabold\">0</span>\n                        </h3>\n                        <div class=\"text-[11px] font-medium text-slate-300\">Создание тестовых и арендных салонов, ссылки и управление подписками</div>\n                    </div>\n                </div>\n                <i id=\"superadminChevron\" class=\"fa-solid fa-chevron-down text-amber-300 transition-transform duration-300\"></i>\n            </button>\n\n            <div id=\"superadminWrapper\" class=\"hidden p-5 border-t border-slate-700 space-y-5 bg-slate-950/60\">\n<div class=\"bg-slate-900 border border-slate-700 rounded-xl p-3 space-y-2\"><h3 class=\"font-bold text-sm\">Обслуживание быстрой витрины</h3><p class=\"text-xs text-slate-300\">Принудительно поставить текущий салон в очередь.</p><button id=\"pilotPublishBtn\" type=\"button\" onclick=\"pilotPublish()\" class=\"w-full py-2 border border-slate-600 rounded-xl text-xs font-bold\">Обновить быструю витрину</button><p id=\"pilotPublishStatus\" role=\"status\" class=\"text-xs text-slate-300\"></p></div>\n                <!-- Форма создания нового салона -->\n                <div class=\"bg-slate-900 p-4 rounded-2xl border border-slate-700 space-y-3\">\n                    <div class=\"text-xs font-extrabold text-amber-300 uppercase flex items-center gap-1.5\">\n                        <i class=\"fa-solid fa-plus-circle\"></i> Создать новый салон\n                    </div>\n                    <div class=\"grid grid-cols-1 sm:grid-cols-2 gap-2.5\">\n                        <div>\n                            <label class=\"text-[10px] font-bold text-slate-400 mb-1 block\">ID для ссылки (только латиница и цифры)</label>\n                            <input type=\"text\" id=\"saNewSalonId\" oninput=\"updateNewSalonUrlPreview()\" placeholder=\"Например: test1 или barber\" class=\"w-full px-3 py-2 text-xs font-bold bg-slate-800 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:border-amber-400 outline-none\">\n                            <div id=\"saNewSalonUrlPreview\" class=\"text-[10px] text-amber-300/90 mt-1 truncate\">Ссылка: ?salon=...</div>\n                        </div>\n                        <div>\n                            <label class=\"text-[10px] font-bold text-slate-400 mb-1 block\">Название салона</label>\n                            <input type=\"text\" id=\"saNewSalonName\" placeholder=\"Например: Барбершоп «БОРОДА»\" class=\"w-full px-3 py-2 text-xs font-bold bg-slate-800 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:border-amber-400 outline-none\">\n                        </div>\n                    </div>\n                    <div class=\"grid grid-cols-1 sm:grid-cols-3 gap-2.5\">\n                        <div>\n                            <label class=\"text-[10px] font-bold text-slate-400 mb-1 block\">Часы работы</label>\n                            <input type=\"text\" id=\"saNewSalonHours\" value=\"09:00 – 21:00\" class=\"w-full px-3 py-2 text-xs font-bold bg-slate-800 border border-slate-600 rounded-xl text-white focus:border-amber-400 outline-none\">\n                        </div>\n                        <div>\n                            <label class=\"text-[10px] font-bold text-slate-400 mb-1 block\">Стартовая палитра</label>\n                            <select id=\"saNewSalonTheme\" class=\"w-full px-3 py-2 text-xs font-bold bg-slate-800 border border-slate-600 rounded-xl text-white focus:border-amber-400 outline-none\">\n                                <option value=\"straz\">Стразы (Розовый)</option>\n                                <option value=\"emerald\">Изумруд (Спа)</option>\n                                <option value=\"gold\">Золото Премиум</option>\n                                <option value=\"barber\">Барбершоп Графит</option>\n                                <option value=\"ocean\">Океан (Синий)</option>\n                                <option value=\"lavender\">Лаванда (Бьюти)</option>\n                            </select>\n                        </div>\n                        <div>\n                            <label class=\"text-[10px] font-bold text-slate-400 mb-1 block\">Email владельца (необязательно)</label>\n                            <input type=\"email\" id=\"saNewSalonEmail\" placeholder=\"owner@salon.ru\" class=\"w-full px-3 py-2 text-xs font-bold bg-slate-800 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:border-amber-400 outline-none\">\n                        </div>\n                    </div>\n                    <button id=\"btnSaCreateSalon\" type=\"button\" onclick=\"createSalonFromSuperadmin()\" class=\"w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs shadow-lg transition flex items-center justify-center gap-2\">\n                        <i class=\"fa-solid fa-wand-magic-sparkles\"></i><span>Создать салон и получить ссылку</span>\n                    </button>\n                </div>\n\n                <!-- Список всех подключенных салонов -->\n                <div class=\"space-y-2.5\">\n                    <div class=\"flex items-center justify-between\">\n                        <div class=\"text-xs font-extrabold text-slate-300 uppercase\">Подключенные салоны:</div>\n                        <button type=\"button\" onclick=\"fetchSuperadminSalons()\" class=\"text-[11px] font-bold text-amber-300 hover:text-amber-200\">🔄 Обновить список</button>\n                    </div>\n                    <div id=\"superadminSalonsList\" class=\"space-y-2.5\">\n                        <div class=\"text-xs text-slate-400 text-center py-3\">Загрузка списка салонов...</div>\n                    </div>\n                </div>\n            </div>\n        </div>\n\n        <!-- ОФОРМЛЕНИЕ, НАЗВАНИЕ И ЦВЕТОВАЯ ПАЛИТРА САЛОНА -->\n        <div class=\"bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden\">\n            <button onclick=\"toggleBrandingAdminSection()\" class=\"w-full p-5 flex items-center justify-between bg-gradient-to-r from-pink-50 to-purple-50 hover:bg-pink-100 transition\">\n                <div class=\"flex items-center gap-3\">\n                    <div class=\"w-8 h-8 rounded-full bg-pink-600 text-white flex items-center justify-center shadow-sm\"><i class=\"fa-solid fa-palette\"></i></div>\n                    <div class=\"text-left\">\n                        <h3 class=\"text-base font-extrabold text-slate-900\">Оформление и название салона</h3>\n                        <div class=\"text-[10px] font-bold text-pink-700\">Бренд, часы работы, палитра и ссылка для клиентов</div>\n                    </div>\n                </div>\n                <i id=\"adminBrandingChevron\" class=\"fa-solid fa-chevron-down text-slate-400 transition-transform duration-300\"></i>\n            </button>\n\n            <div id=\"adminBrandingWrapper\" class=\"hidden p-5 border-t border-slate-100 space-y-4 bg-slate-50/50\">\n                <!-- Персональные ссылки салона (MAX и Веб) -->\n                <div class=\"bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs space-y-3\">\n                    <div class=\"space-y-1.5\">\n                        <label class=\"text-[11px] font-extrabold text-pink-700 uppercase flex items-center gap-1.5\">\n                            <i class=\"fa-solid fa-paper-plane\"></i> Ссылка в MAX (основная для клиентов)\n                        </label>\n                        <div class=\"flex gap-2\">\n                            <input type=\"text\" id=\"adminSalonMaxUrl\" readonly class=\"flex-1 px-3 py-2 text-xs font-semibold bg-pink-50/50 border border-pink-200 rounded-lg text-slate-800\">\n                            <button type=\"button\" onclick=\"copySalonMaxUrl()\" class=\"px-3.5 py-2 rounded-lg bg-pink-600 text-white text-xs font-bold hover:opacity-90 transition shrink-0\">\n                                <i class=\"fa-regular fa-copy mr-1\"></i>Копировать\n                            </button>\n                        </div>\n                        <div class=\"text-[10px] text-slate-500\">Откройте эту ссылку в MAX — бот «Мой визит» запомнит ваш салон за клиентом и прикрепит к кнопке «Открыть».</div>\n                    </div>\n\n                    <div class=\"space-y-1.5 pt-2.5 border-t border-slate-100\">\n                        <label class=\"text-[11px] font-extrabold text-slate-600 uppercase\">Прямая веб-ссылка (для сайта и браузера)</label>\n                        <div class=\"flex gap-2\">\n                            <input type=\"text\" id=\"adminSalonShareUrl\" readonly class=\"flex-1 px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg text-slate-700\">\n                            <button type=\"button\" onclick=\"copySalonShareUrl()\" class=\"px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition shrink-0\">\n                                <i class=\"fa-regular fa-copy mr-1\"></i>Копировать\n                            </button>\n                        </div>\n                    </div>\n                </div>\n\n                <!-- Название и часы работы -->\n                <div class=\"grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-xs\">\n                    <div>\n                        <label class=\"text-[11px] font-bold text-slate-600 mb-1 block\">Название салона</label>\n                        <input type=\"text\" id=\"adminSalonNameInput\" oninput=\"updateBrandingPreview()\" placeholder=\"Например: Салон «Венера»\" class=\"w-full px-3 py-2 text-sm font-bold border border-slate-300 rounded-xl focus:border-pink-600\">\n                    </div>\n                    <div>\n                        <label class=\"text-[11px] font-bold text-slate-600 mb-1 block\">Часы работы (в шапке)</label>\n                        <input type=\"text\" id=\"adminSalonHoursInput\" oninput=\"updateBrandingPreview()\" placeholder=\"08:00 – 21:00\" class=\"w-full px-3 py-2 text-sm font-bold border border-slate-300 rounded-xl focus:border-pink-600\">\n                    </div>\n                </div>\n\n                <!-- Готовые цветовые палитры -->\n                <div class=\"bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3\">\n                    <div class=\"text-xs font-extrabold text-slate-800 uppercase\">Готовые цветовые палитры:</div>\n                    <div id=\"adminThemePresetsGrid\" class=\"grid grid-cols-2 sm:grid-cols-3 gap-2\"></div>\n\n                    <div class=\"pt-2 border-t border-slate-100\">\n                        <div class=\"text-[11px] font-bold text-slate-600 mb-2\">Или настройте свои цвета вручную:</div>\n                        <div class=\"grid grid-cols-3 gap-2\">\n                            <label class=\"flex items-center gap-2 p-2 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer\">\n                                <input type=\"color\" id=\"adminColorPrimary\" oninput=\"onCustomColorInput()\" value=\"#db2777\" class=\"w-7 h-7 rounded border-0 cursor-pointer bg-transparent\">\n                                <span class=\"text-[10px] font-bold text-slate-700 leading-tight\">Акцент и кнопки</span>\n                            </label>\n                            <label class=\"flex items-center gap-2 p-2 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer\">\n                                <input type=\"color\" id=\"adminColorGradStart\" oninput=\"onCustomColorInput()\" value=\"#581c87\" class=\"w-7 h-7 rounded border-0 cursor-pointer bg-transparent\">\n                                <span class=\"text-[10px] font-bold text-slate-700 leading-tight\">Шапка (начало)</span>\n                            </label>\n                            <label class=\"flex items-center gap-2 p-2 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer\">\n                                <input type=\"color\" id=\"adminColorGradEnd\" oninput=\"onCustomColorInput()\" value=\"#be185d\" class=\"w-7 h-7 rounded border-0 cursor-pointer bg-transparent\">\n                                <span class=\"text-[10px] font-bold text-slate-700 leading-tight\">Шапка (конец)</span>\n                            </label>\n                        </div>\n                    </div>\n\n                    <!-- Предпросмотр шапки -->\n                    <div id=\"brandingPreviewCard\" class=\"rounded-2xl p-4 text-white shadow-md transition-all\" style=\"background: linear-gradient(135deg, #581c87 0%, #9d174d 50%, #be185d 100%);\">\n                        <div class=\"inline-flex items-center gap-1.5 bg-white/15 px-2 py-0.5 rounded-full text-[10px] font-semibold mb-1.5\">\n                            <i class=\"fa-regular fa-clock\"></i> <span id=\"previewWorkHours\">08:00 – 21:00</span>\n                        </div>\n                        <div class=\"flex items-center justify-between gap-2\">\n                            <div id=\"previewSalonName\" class=\"text-lg font-extrabold tracking-tight truncate\">Салон «СТРАЗЫ»</div>\n                            <span id=\"previewAccentBtn\" class=\"px-3 py-1.5 rounded-lg text-[11px] font-bold text-white shadow\" style=\"background-color: #db2777;\">Записаться</span>\n                        </div>\n                    </div>\n                </div>\n\n                <div class=\"bg-white border border-slate-200 rounded-xl p-3 space-y-3\" id=\"integratedCategories\">\n                    <h3 class=\"font-extrabold text-sm\">Категории услуг</h3>\n                    <p class=\"text-xs text-slate-500\">Названия, значки, порядок и видимость. ID услуг и история записей не меняются.</p>\n                    <button type=\"button\" id=\"catLoadIntegrated\" class=\"w-full py-2 border rounded-lg font-bold text-xs\" onclick=\"integratedCategories.load()\">Открыть редактор категорий</button>\n                    <div id=\"catIntegratedFields\" hidden class=\"space-y-2\">\n                        <div id=\"catIntegratedRows\" class=\"space-y-2\"></div>\n                        <button type=\"button\" id=\"catAddIntegrated\" class=\"w-full py-2 border rounded-lg text-xs font-bold\">+ Добавить категорию</button>\n                        <p class=\"text-xs font-bold\">Предпросмотр</p><div id=\"catIntegratedPreview\" class=\"flex flex-wrap gap-1.5\"></div>\n                    </div>\n                    <p id=\"catIntegratedStatus\" class=\"text-xs text-slate-600\" role=\"status\"></p>\n                </div>\n                <p class=\"text-xs text-slate-500\" role=\"status\">Витрина обновляется автоматически после сохранения. Публикация может происходить с задержкой.</p><button id=\"btnSaveSalonBranding\" onclick=\"saveSalonBranding()\" class=\"w-full py-3 rounded-xl strass-gradient text-white text-sm font-bold shadow-lg hover:opacity-95 transition\">\n                    Сохранить оформление салона\n                </button>\n            </div>\n        </div>\n\n        <div class=\"bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden\">\n            <button onclick=\"toggleLoyaltyAdminSection()\" class=\"w-full p-5 flex items-center justify-between bg-gradient-to-r from-pink-50 to-purple-50 hover:bg-pink-100 transition\">\n                <div class=\"flex items-center gap-3\">\n                    <div class=\"w-8 h-8 rounded-full bg-pink-600 text-white flex items-center justify-center shadow-sm\"><i class=\"fa-solid fa-gift\"></i></div>\n                    <div class=\"text-left\">\n                        <h3 class=\"text-base font-extrabold text-slate-900\">Программа лояльности</h3>\n                        <div class=\"text-[10px] font-bold text-pink-700\">Настройки скидок и уровней</div>\n                    </div>\n                </div>\n                <i id=\"adminLoyaltyChevron\" class=\"fa-solid fa-chevron-down text-slate-400 transition-transform duration-300\"></i>\n            </button>\n            \n            <div id=\"adminLoyaltyWrapper\" class=\"hidden p-5 border-t border-slate-100 space-y-4 bg-slate-50/50\">\n                <div class=\"flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm\">\n                    <div>\n                        <div class=\"text-sm font-extrabold text-slate-900\">Статус программы</div>\n                        <div class=\"text-[11px] font-medium text-slate-500 mt-0.5\">Включает или полностью отключает начисление скидок.</div>\n                    </div>\n                    <button id=\"btnToggleLoyaltyStatus\" onclick=\"toggleLoyaltyStatus()\" class=\"px-4 py-2 rounded-xl text-xs font-bold bg-slate-200 text-slate-700\">Загрузка...</button>\n                </div>\n                \n                <div>\n                    <h4 class=\"text-xs font-extrabold text-slate-800 uppercase mb-3 ml-1\">Конструктор уровней:</h4>\n                    <div id=\"adminLoyaltyLevelsContainer\" class=\"space-y-3\">\n                        <!-- Сюда скрипт вставит карточки уровней -->\n                    </div>\n                </div>\n                \n                <button id=\"btnSaveLoyaltyLevels\" onclick=\"saveLoyaltyLevels()\" class=\"w-full py-3 rounded-xl strass-gradient text-white text-sm font-bold shadow-lg hover:opacity-95 transition\">\n                    Сохранить изменения уровней\n                </button>\n            </div>\n        </div>\n\n        <div class=\"bg-white rounded-2xl p-5 shadow-md border border-slate-200 space-y-5\">\n            <h3 class=\"text-base font-extrabold text-slate-900\"><i class=\"fa-solid fa-users text-pink-600 mr-2\"></i>Мастера салона</h3>\n            <div id=\"adminMastersFullList\" class=\"grid grid-cols-1 md:grid-cols-2 gap-3\"></div>\n\n            <div class=\"bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3\">\n                <div class=\"text-xs font-extrabold text-slate-900 uppercase\"><i class=\"fa-solid fa-user-plus text-emerald-600 mr-1.5\"></i>+ Регистрация мастера</div>\n                <div class=\"grid grid-cols-1 sm:grid-cols-4 gap-2\">\n                    <input type=\"text\" id=\"newMasterName\" placeholder=\"Имя (Ольга)\" class=\"px-3 py-2 text-xs border border-slate-300 rounded-xl\">\n                    <input type=\"text\" id=\"newMasterRole\" placeholder=\"Должность\" class=\"px-3 py-2 text-xs border border-slate-300 rounded-xl\">\n                    <input type=\"text\" id=\"newMasterLogin\" placeholder=\"Логин\" class=\"px-3 py-2 text-xs border border-slate-300 rounded-xl\">\n                    <input type=\"text\" id=\"newMasterPass\" placeholder=\"Пароль\" value=\"123456\" class=\"px-3 py-2 text-xs border border-slate-300 rounded-xl\">\n                </div>\n                <button onclick=\"saveNewMasterToSupabase()\" class=\"w-full py-2.5 rounded-xl strass-gradient text-white text-xs font-bold shadow hover:opacity-95\">\n                    Сохранить в базу\n                </button>\n            </div>\n        </div>\n\n        <div class=\"bg-white rounded-2xl p-5 shadow-md border border-slate-200\">\n            <h3 class=\"text-base font-extrabold text-slate-900 pb-3 border-b border-slate-100\"><i class=\"fa-solid fa-cloud text-blue-600 mr-2\"></i>Все заявки салона</h3>\n            <div id=\"adminBookingsList\" class=\"divide-y divide-slate-100 mt-2 max-h-96 overflow-y-auto pr-1\"></div>\n        </div>\n    </div>\n\n    <!-- ========================================================== -->\n    <!-- 5. ЭКРАН ОСТАВЛЕНИЯ ОТЗЫВА (ПО ССЫЛКЕ)                     -->\n    <!-- ========================================================== -->\n    <div id=\"viewReviewForm\" class=\"hidden max-w-md mx-auto mt-6 px-4\">\n        <div class=\"bg-white rounded-[2rem] p-6 shadow-2xl border border-slate-200 text-center relative overflow-hidden\">\n            <div class=\"w-16 h-16 bg-pink-50 text-pink-600 rounded-full flex items-center justify-center mx-auto text-3xl mb-4 shadow-sm\"><i class=\"fa-solid fa-heart\"></i></div>\n            <h2 class=\"text-xl font-extrabold text-slate-900 mb-2\">Оцените ваш визит</h2>\n            <p class=\"text-sm text-slate-500 mb-6\">Мастер: <strong id=\"revMasterName\" class=\"text-slate-800\">Имя</strong><br>Услуга: <strong id=\"revServiceName\" class=\"text-slate-800\">Услуга</strong></p>\n            \n            <div class=\"flex justify-center gap-2 mb-4 text-3xl text-slate-200\" id=\"linkStarSelector\">\n                <!-- Звезды -->\n            </div>\n            \n            <input type=\"text\" id=\"revClientName\" class=\"w-full px-4 py-3 text-sm border border-slate-200 rounded-xl mb-3 outline-none font-bold bg-slate-50 text-slate-600\" readonly>\n            <textarea id=\"revReviewText\" placeholder=\"Что вам понравилось? Напишите пару слов...\" rows=\"3\" class=\"w-full px-4 py-3 text-sm border border-slate-300 rounded-xl mb-4 focus:border-pink-500 outline-none\"></textarea>\n            \n            <button onclick=\"submitLinkReview()\" class=\"w-full py-3.5 strass-gradient text-white text-sm font-bold rounded-xl shadow-lg hover:opacity-95 transition\">Отправить отзыв</button>\n        </div>\n    </div>\n\n    <!-- ВСПЛЫВАЮЩИЕ УВЕДОМЛЕНИЯ -->\n    <div id=\"toastNotification\" class=\"hidden fixed bottom-5 right-5 z-50 max-w-sm bg-slate-900 text-white px-4 py-3.5 rounded-2xl shadow-2xl border border-pink-500/40 flex items-start gap-3\">\n        <div class=\"text-xs leading-relaxed\">\n            <div class=\"font-bold text-pink-300\" id=\"toastTitle\">Уведомление</div>\n            <div class=\"text-slate-200 mt-0.5\" id=\"toastMessage\">Текст</div>\n        </div>\n    </div>\n\n    ";
const pilotStyle=document.createElement('style');pilotStyle.textContent="\n        :root {\n            --brand-primary: #db2777;\n            --brand-primary-dark: #be185d;\n            --brand-soft: #fdf2f8;\n            --brand-soft-2: #fce7f3;\n            --brand-border: #fbcfe8;\n            --brand-light-text: #fbcfe8;\n            --brand-grad-start: #581c87;\n            --brand-grad-mid: #9d174d;\n            --brand-grad-end: #be185d;\n            --brand-bg-1: #fdf2f8;\n            --brand-bg-2: #f3e8ff;\n        }\n        body { font-family: 'Inter', sans-serif; background: radial-gradient(circle at top right, var(--brand-bg-1), var(--brand-bg-2), #f8fafc); min-height: 100vh; }\n        .no-scrollbar::-webkit-scrollbar { display: none; }\n        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }\n        .strass-gradient { background: linear-gradient(135deg, var(--brand-grad-start) 0%, var(--brand-grad-mid) 50%, var(--brand-grad-end) 100%); }\n        .rose-gold-badge { background: linear-gradient(135deg, var(--brand-soft-2) 0%, var(--brand-border) 100%); color: var(--brand-primary-dark); }\n        @keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }\n        .animate-slide-up { animation: slideUp 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards; }\n        @keyframes pulseGlow { 0%, 100% { transform: scale(1); opacity: 0.9; } 50% { transform: scale(1.15); opacity: 1; } }\n        .sparkle-icon { animation: pulseGlow 2.5s infinite ease-in-out; }\n   html, body {\n            overscroll-behavior-y: none;\n            overscroll-behavior-x: none;\n        }\n        #bookingModal, #masterProfileModal {\n            overscroll-behavior: contain;\n        }\n    ";document.head.append(pilotStyle);

        const SUPABASE_URL = 'https://doxrfdkeojwxvnzlfwob.supabase.co';
        const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRveHJmZGtlb2p3eHZuemxmd29iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM3MTE2MDIsImV4cCI6MjEwOTI4NzYwMn0.YiQlq1boybyFqxZK8rUQ9Ta67alPHMlBgqGf5JCcPlU';
        
        let sbClient = null;
        let categoryTestWrite = false;
        let pilotBrandWrite = false;
        let pilotCatalogWrite = false;
        let pilotReady = false;
        let pilotBookingWrite = false;
        let pilotNotifyWrite = false;
        let pilotScheduleReady = false;
        if (window.supabase) { sbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY); }
const BOT_USERNAME = 'se14886317_bot';

function getSalonMaxUrl(salonId) {
    return 'https://max.ru/' + BOT_USERNAME + '?start=salon_' + encodeURIComponent(salonId);
}

function getMessengerUserId() {
    if (window.WebApp && window.WebApp.initDataUnsafe && window.WebApp.initDataUnsafe.user && window.WebApp.initDataUnsafe.user.id) {
        return String(window.WebApp.initDataUnsafe.user.id);
    }
    if (window.MaxWebApp && window.MaxWebApp.initDataUnsafe && window.MaxWebApp.initDataUnsafe.user && window.MaxWebApp.initDataUnsafe.user.id) {
        return String(window.MaxWebApp.initDataUnsafe.user.id);
    }
    if (window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initDataUnsafe && window.Telegram.WebApp.initDataUnsafe.user && window.Telegram.WebApp.initDataUnsafe.user.id) {
        return String(window.Telegram.WebApp.initDataUnsafe.user.id);
    }
    return null;
}

function getMessengerStartParam() {
    const raw =
        (window.WebApp && window.WebApp.initDataUnsafe && window.WebApp.initDataUnsafe.start_param) ||
        (window.MaxWebApp && window.MaxWebApp.initDataUnsafe && window.MaxWebApp.initDataUnsafe.start_param) ||
        (window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initDataUnsafe && window.Telegram.WebApp.initDataUnsafe.start_param) ||
        '';
    return String(raw).trim();
}

// --- Какой салон открыт: URL ?salon=... -> start_param -> запомненный салон в MAX -> 'straz' ---
const salonParams = new URLSearchParams(window.location.search);
const hasExplicitSalonParam = salonParams.has('salon') && salonParams.get('salon').trim().length > 0;
let currentSalonId = window.pilotSalon;
let MASTER_STORAGE_KEY = 'salon_master_' + currentSalonId;

async function resolveActiveSalon() {
    const maxUserId = getMessengerUserId();

    if (hasExplicitSalonParam) {
        MASTER_STORAGE_KEY = 'salon_master_' + currentSalonId;
        if (maxUserId && sbClient) {
            try { await sbClient.rpc('save_user_last_salon', { p_user_id: maxUserId, p_salon_id: currentSalonId }); } catch (e) {}
        }
        return;
    }

    const startParam = getMessengerStartParam();
    if (startParam) {
        const candidate = startParam.startsWith('salon_') ? startParam.slice(6).toLowerCase() : startParam.toLowerCase();
        if (/^[a-z0-9_-]{2,40}$/.test(candidate)) {
            currentSalonId = candidate;
            MASTER_STORAGE_KEY = 'salon_master_' + currentSalonId;
            if (maxUserId && sbClient) {
                try { await sbClient.rpc('save_user_last_salon', { p_user_id: maxUserId, p_salon_id: currentSalonId }); } catch (e) {}
            }
            return;
        }
    }

    // Если приложение открыто через синюю кнопку «Открыть» в MAX (без ?salon= в URL),
    // подгружаем последний салон, по ссылке которого переходил пользователь
    if (maxUserId && sbClient) {
        try {
            const { data: rememberedSalon, error } = await sbClient.rpc('get_user_last_salon', { p_user_id: maxUserId });
            if (!error && rememberedSalon && typeof rememberedSalon === 'string') {
                currentSalonId = rememberedSalon.trim().toLowerCase();
                MASTER_STORAGE_KEY = 'salon_master_' + currentSalonId;
            }
        } catch (e) {
            console.warn('Не удалось получить последний салон пользователя:', e);
        }
    }
}

// --- ГОТОВЫЕ ЦВЕТОВЫЕ ПАЛИТРЫ ДЛЯ САЛОНОВ ---
const SALON_THEMES = {
    straz:    { label: 'Стразы (Розовый)', primary: '#db2777', gradStart: '#581c87', gradEnd: '#be185d' },
    emerald:  { label: 'Изумруд (Спа)',     primary: '#059669', gradStart: '#064e3b', gradEnd: '#0d9488' },
    gold:     { label: 'Золото Премиум',    primary: '#b45309', gradStart: '#1c1917', gradEnd: '#92400e' },
    barber:   { label: 'Барбершоп Графит',  primary: '#334155', gradStart: '#0f172a', gradEnd: '#475569' },
    ocean:    { label: 'Океан (Синий)',     primary: '#2563eb', gradStart: '#1e3a8a', gradEnd: '#0284c7' },
    lavender: { label: 'Лаванда (Бьюти)',   primary: '#7c3aed', gradStart: '#4c1d95', gradEnd: '#9333ea' }
};

let currentSalonConfig = {
    id: currentSalonId,
    name: 'Салон «СТРАЗЫ»',
    work_hours: '08:00 – 21:00',
    is_active: true,
    theme_preset: 'straz',
    color_primary: '#db2777',
    color_grad_start: '#581c87',
    color_grad_end: '#be185d'
};

function sanitizeHex(hex, fallback) {
    return /^#[0-9a-fA-F]{6}$/.test(hex || '') ? hex : fallback;
}

function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    return {
        r: parseInt(clean.substring(0, 2), 16),
        g: parseInt(clean.substring(2, 4), 16),
        b: parseInt(clean.substring(4, 6), 16)
    };
}

function mixHex(hex1, hex2, weight) {
    const c1 = hexToRgb(hex1);
    const c2 = hexToRgb(hex2);
    const r = Math.round(c1.r * weight + c2.r * (1 - weight));
    const g = Math.round(c1.g * weight + c2.g * (1 - weight));
    const b = Math.round(c1.b * weight + c2.b * (1 - weight));
    return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
}

function applySalonTheme(cfg) {
    const primary   = sanitizeHex(cfg.color_primary, '#db2777');
    const gradStart = sanitizeHex(cfg.color_grad_start, '#581c87');
    const gradEnd   = sanitizeHex(cfg.color_grad_end, '#be185d');
    const gradMid   = mixHex(gradStart, gradEnd, 0.45);

    const primaryDark = mixHex(primary, '#000000', 0.82);
    const soft        = mixHex(primary, '#ffffff', 0.08);
    const soft2       = mixHex(primary, '#ffffff', 0.16);
    const border      = mixHex(primary, '#ffffff', 0.28);
    const lightText   = mixHex(primary, '#ffffff', 0.35);
    const bg1         = mixHex(primary, '#ffffff', 0.09);
    const bg2         = mixHex(gradStart, '#ffffff', 0.08);

    const root = document.documentElement.style;
    root.setProperty('--brand-primary', primary);
    root.setProperty('--brand-primary-dark', primaryDark);
    root.setProperty('--brand-soft', soft);
    root.setProperty('--brand-soft-2', soft2);
    root.setProperty('--brand-border', border);
    root.setProperty('--brand-light-text', lightText);
    root.setProperty('--brand-grad-start', gradStart);
    root.setProperty('--brand-grad-mid', gradMid);
    root.setProperty('--brand-grad-end', gradEnd);
    root.setProperty('--brand-bg-1', bg1);
    root.setProperty('--brand-bg-2', bg2);

    let styleEl = document.getElementById('dynamicBrandTheme');
    if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = 'dynamicBrandTheme';
        document.head.appendChild(styleEl);
    }
    styleEl.textContent = `
        body { background: radial-gradient(circle at top right, ${bg1}, ${bg2}, #f8fafc) !important; }
        .strass-gradient { background: linear-gradient(135deg, ${gradStart} 0%, ${gradMid} 50%, ${gradEnd} 100%) !important; }
        .bg-pink-600 { background-color: ${primary} !important; }
        .bg-pink-50 { background-color: ${soft} !important; }
        .bg-pink-100 { background-color: ${soft2} !important; }
        .hover\\:bg-pink-50:hover { background-color: ${soft} !important; }
        .hover\\:bg-pink-100:hover { background-color: ${soft2} !important; }
        .text-pink-600 { color: ${primary} !important; }
        .text-pink-700 { color: ${primaryDark} !important; }
        .text-pink-400, .text-pink-300, .text-pink-200 { color: ${lightText} !important; }
        .text-pink-100 { color: ${soft2} !important; }
        .border-pink-600 { border-color: ${primary} !important; }
        .border-pink-200, .border-pink-100 { border-color: ${border} !important; }
        .hover\\:border-pink-300:hover, .hover\\:border-pink-400:hover { border-color: ${primary} !important; }
        .focus\\:border-pink-600:focus, .focus\\:border-pink-500:focus { border-color: ${primary} !important; }
        .from-pink-50 { --tw-gradient-from: ${soft} !important; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to) !important; }
        .to-purple-50 { --tw-gradient-to: ${bg2} !important; }
        .from-pink-400 { --tw-gradient-from: ${lightText} !important; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to) !important; }
        .to-pink-600 { --tw-gradient-to: ${primary} !important; }
    `;
}

function applySalonIdentity(cfg) {
    const displayName = (cfg && cfg.name && cfg.name.trim()) ? cfg.name.trim() : currentSalonId;
    const hours = (cfg && cfg.work_hours && cfg.work_hours.trim()) ? cfg.work_hours.trim() : '08:00 – 21:00';

    document.title = `${displayName} — Онлайн-запись`;
    const navNameEl = document.getElementById('navSalonName');
    const heroNameEl = document.getElementById('heroSalonName');
    const heroHoursEl = document.getElementById('heroWorkHours');
    const adminBadgeEl = document.getElementById('adminSalonBadge');
    const inactiveBanner = document.getElementById('salonInactiveBanner');

    if (navNameEl) navNameEl.textContent = displayName;
    if (heroNameEl) heroNameEl.textContent = displayName.toUpperCase();
    if (heroHoursEl) heroHoursEl.textContent = hours;
    if (adminBadgeEl) adminBadgeEl.textContent = `Панель управления • ${displayName}`;
    if (inactiveBanner) {
        if (cfg && cfg.is_active === false) inactiveBanner.classList.remove('hidden');
        else inactiveBanner.classList.add('hidden');
    }
    applySalonTheme(cfg || currentSalonConfig);
}

async function loadSalonConfig() {
    if (!sbClient) {
        applySalonIdentity(currentSalonConfig);
        return false;
    }
    const { data, error } = await sbClient
        .from('salons')
        .select('*')
        .eq('id', currentSalonId)
        .maybeSingle();

    if (data && !error && data.id===currentSalonId) {
        currentSalonConfig = {
            id: data.id,
            name: data.name || currentSalonId,
            work_hours: data.work_hours || '08:00 – 21:00',
            is_active: data.is_active !== false,
            theme_preset: data.theme_preset || 'straz',
            color_primary: data.color_primary || '#db2777',
            color_grad_start: data.color_grad_start || '#581c87',
            color_grad_end: data.color_grad_end || '#be185d',
            service_categories: data.service_categories ?? null
        };
        applyCategoryConfig(data.service_categories ?? null);
    } else {
        applyCategoryConfig(null);
        if (currentSalonId !== 'straz') currentSalonConfig.name = `Салон «${currentSalonId}»`;
    }
    applySalonIdentity(currentSalonConfig);
    return Boolean(data && !error && data.id===currentSalonId);
}

        const WORK_HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
        const CLOSING_HOUR = 21;
        function formatHour(h) { return String(h).padStart(2, '0') + ':00'; }

        const DAYS_SHORT = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
        const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

        function generateCalendarDays() {
            const list = []; const base = new Date();
            for (let i = 0; i < 14; i++) {
                const d = new Date(base); d.setDate(base.getDate() + i);
                const iso = d.toISOString().split('T')[0];
                list.push({ id: iso, dayNum: d.getDate(), dow: DAYS_SHORT[d.getDay()], relativeLabel: i === 0 ? 'Сегодня' : i === 1 ? 'Завтра' : `${d.getDate()} ${MONTHS[d.getMonth()].slice(0,3)}`, fullLabel: i === 0 ? `Сегодня` : `${d.getDate()} ${MONTHS[d.getMonth()]}` });
            }
            return list;
        }
        const calendarDays = generateCalendarDays();

        const defaultCategoriesConfig = [
            { id: 'ВОЛОСЫ', title: 'Волосы', icon: '💇‍♀️' },
            { id: 'НОГТИ', title: 'Ногти', icon: '💅' },
            { id: 'ЛИЦО_ТЕЛО', title: 'Лицо и Тело', icon: '🧖‍♀️' },
            { id: 'БРОВИ_РЕСНИЦЫ', title: 'Брови и Ресницы', icon: '👁️' },
            { id: 'ПИРСИНГ', title: 'Пирсинг', icon: '💎' }
        ].map((x,order)=>({...x,order,enabled:true}));
        let categoriesConfig = defaultCategoriesConfig.map(x=>({...x}));

        let mastersData = [];
        let bookingsList = [];
        let currentCategory = 'ВОЛОСЫ';
        let selectedDateId = calendarDays[0].id;
        let selectedServiceTitle = null, selectedMasterId = null, selectedStartHour = null;
        let clientMasterId = null, clientMasterSalon = null;
        let dynamicCategoryServices = []; 
        let allReviews = [];
        let currentProfileMasterId = null;
        let linkReviewRating = 5;

        let currentRole = 'guest'; 
        let currentMasterUser = null; 
        let currentEditingServices = []; 
        let masterBookingsList = [];
        let masterFilterMode = 'TODAY';
        let masterActiveDateId = calendarDays[0].id;

        function ensureMasterSchedule(m) {
            if (!m.scheduleByDate) m.scheduleByDate = {};
            calendarDays.forEach(d => {
                const saved = (m.schedule && m.schedule[d.id]) ? m.schedule[d.id] : null;
                m.scheduleByDate[d.id] = {
                    isDayOff: saved ? !!saved.isDayOff : false,
                    blockedHours: saved && Array.isArray(saved.blockedHours) ? [...saved.blockedHours] : [],
                    busyHours: saved && Array.isArray(saved.blockedHours) ? [...saved.blockedHours] : []
                };
            });
        }

        function escapeCategoryHtml(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
        function parseIntegratedCategories(raw){
            if(raw==null)return defaultCategoriesConfig.map(x=>({...x}));
            if(!Array.isArray(raw)||!raw.length||raw.length>40||raw.some(c=>!c||typeof c.id!=='string'||!/^\p{L}[\p{L}\p{N}_-]{0,79}$/u.test(c.id)||typeof c.title!=='string'||!c.title.trim()||c.title.length>60||typeof c.icon!=='string'||c.icon.length>40||typeof c.enabled!=='boolean'||!Number.isInteger(c.order))||new Set(raw.map(c=>c.id)).size!==raw.length||!raw.some(c=>c.enabled))throw Error('Некорректные настройки категорий');
            return raw.map(c=>({id:c.id,title:c.title,icon:c.icon,enabled:c.enabled,order:c.order})).sort((a,b)=>a.order-b.order);
        }
        function renderCategoryOptions(){const el=document.getElementById('mNewSvcCat');if(!el)return;const prev=el.value;el.replaceChildren();for(const c of categoriesConfig.filter(c=>c.enabled)){const o=document.createElement('option');o.value=c.id;o.textContent=c.icon+' '+c.title;el.append(o);}if([...el.options].some(o=>o.value===prev))el.value=prev;}
        function applyCategoryConfig(raw){try{categoriesConfig=parseIntegratedCategories(raw);}catch(e){categoriesConfig=parseIntegratedCategories(null);console.warn('Категории: использованы стандартные настройки');}if(!categoriesConfig.some(c=>c.id===currentCategory&&c.enabled))currentCategory=categoriesConfig.find(c=>c.enabled).id;renderCategoryOptions();renderCategoryTabs();}
        const integratedCategories=(()=>{
            const $=id=>document.getElementById(id), icons=['💇‍♀️','💅','🧖‍♀️','👁️','💎','💈','✂️','💆','💄','🌿','✨','🦶','🌸','🪒','🧴','🦋','🪮','💇‍♂️','🫧','🪷','⭐'];
            let rows=[],original=null,salon=null,busy=false;
            function node(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
            function status(text){$('catIntegratedStatus').textContent=text;}
            function reset(){salon=null;rows=[];original=null;$('catIntegratedFields').hidden=true;status('');}
            function preview(){const root=$('catIntegratedPreview');root.replaceChildren();for(const c of rows.filter(c=>c.enabled))root.append(node('span',c.icon+' '+c.title,'bg-slate-100 text-slate-800 rounded-xl px-2 py-1 text-xs font-bold'));}
            function draw(){const root=$('catIntegratedRows');root.replaceChildren();rows.forEach((c,i)=>{const card=node('div',undefined,'border rounded-xl p-2 space-y-2');const top=node('div',undefined,'flex gap-2');const ic=node('select',undefined,'border rounded-lg p-1 text-sm');for(const icon of new Set([c.icon,...icons])){let o=node('option',icon);o.value=icon;ic.append(o);}ic.value=c.icon;ic.disabled=busy||salon!==currentSalonId||currentRole!=='admin';ic.onchange=()=>{c.icon=ic.value;preview();};const title=node('input',undefined,'border rounded-lg p-2 text-xs flex-1 min-w-0');title.value=c.title;title.maxLength=60;title.disabled=busy||salon!==currentSalonId||currentRole!=='admin';title.oninput=()=>{c.title=title.value;preview();};top.append(ic,title);const bottom=node('div',undefined,'flex items-center gap-2');const label=node('label',undefined,'flex-1 text-xs');const check=node('input');check.type='checkbox';check.checked=c.enabled;check.disabled=busy||salon!==currentSalonId||currentRole!=='admin';check.onchange=()=>{c.enabled=check.checked;preview();};label.append(check,document.createTextNode(' Показывать'));bottom.append(label);for(const [d,txt] of [[-1,'↑'],[1,'↓']]){const b=node('button',txt,'border rounded-lg px-3 py-1');b.type='button';b.disabled=busy||salon!==currentSalonId||currentRole!=='admin'||i+d<0||i+d>=rows.length;b.onclick=()=>{[rows[i],rows[i+d]]=[rows[i+d],rows[i]];draw();};bottom.append(b);}card.append(top,bottom);root.append(card);});$('catAddIntegrated').disabled=busy||salon!==currentSalonId||currentRole!=='admin'||rows.length>=40;preview();}
            async function permission(id){if(currentRole!=='admin'||!sbClient||id!==currentSalonId)throw Error('Нет доступа');const {data,error}=await sbClient.rpc('check_my_salon_admin',{p_salon_id:id});if(error||data!==true)throw Error('Нет подтверждённых прав администратора');}
            async function load(){if(busy)return;busy=true;reset();$('catLoadIntegrated').disabled=true;const id=currentSalonId;try{await permission(id);const {data,error}=await sbClient.from('salons').select('id,service_categories').eq('id',id).single();if(error||!data||data.id!==id||currentRole!=='admin')throw Error('Не удалось загрузить настройки');rows=parseIntegratedCategories(data.service_categories);original=data.service_categories;salon=id;$('catIntegratedFields').hidden=false;status('Настройки загружены. Для сохранения нажмите общую кнопку оформления ниже.');}catch(e){status(e.message);}finally{busy=false;$('catLoadIntegrated').disabled=false;if(salon)draw();}}
            function draft(id){
                if(busy)throw Error('Дождитесь загрузки категорий.');
                if(salon===null)return null;
                if(salon!==id)throw Error('Откройте категории текущего салона заново.');
                const next=rows.map((c,order)=>({...c,title:c.title.trim(),order}));
                const prev=parseIntegratedCategories(original).map((c,order)=>({...c,order}));
                if(JSON.stringify(next)===JSON.stringify(prev))return null;
                if(!next.some(c=>c.enabled)||next.some(c=>!c.title||c.title.length>60||/[<>\u0000-\u001f]/u.test(c.title)||!icons.includes(c.icon))||new Set(next.map(c=>c.title.toLocaleLowerCase('ru'))).size!==next.length)throw Error('Нужны уникальные непустые названия, допустимые значки и хотя бы одна видимая категория.');
                return {next,original};
            }
            function lock(value){busy=value;$('catLoadIntegrated').disabled=value;if(salon)draw();}
            function accept(id,raw){if(salon!==id)return;original=raw;rows=parseIntegratedCategories(raw);status('Категории сохранены. Витрина обновляется автоматически.');draw();}
            $('catAddIntegrated').onclick=()=>{if(busy||salon!==currentSalonId||currentRole!=='admin'||rows.length>=40)return;rows.push({id:'cat_'+crypto.randomUUID().replaceAll('-',''),title:'Новая категория',icon:'✨',enabled:true,order:rows.length});draw();};
            return {load,reset,draft,lock,accept};
        })();

        async function pilotInitialize() {
            if(!sbClient) throw Error('Библиотека Supabase недоступна');
            await resolveActiveSalon();
            if(!/^[a-z0-9_-]{2,40}$/.test(currentSalonId)|| (hasExplicitSalonParam&&!/^[a-z0-9_-]{2,40}$/.test(salonParams.get('salon')))) throw Error('Некорректный ID салона');
            if(!await loadSalonConfig()) throw Error('Настройки салона не получены');
            renderCategoryTabs(); renderClientMainDateStrip();
            if(currentSalonConfig.is_active!==false){
                if(!await fetchMastersFromSupabase()) throw Error('Каталог не получен');
                if(!await syncPublicBusySlots()) throw Error('Расписание не получено');
            }
            pilotReady=true;
            const reviewBookingId=new URLSearchParams(location.search).get('review');
            if(reviewBookingId){
                const {data:bData,error}=await sbClient.from('bookings').select('*').eq('id',reviewBookingId).eq('salon_id',currentSalonId).single();
                if(bData&&!error){
                    ['viewClient','viewAuth','viewMasterLK','viewAdmin'].forEach(id=>document.getElementById(id).classList.add('hidden'));
                    document.getElementById('viewReviewForm').classList.remove('hidden');
                    document.getElementById('revMasterName').textContent=bData.master_name;
                    document.getElementById('revServiceName').textContent=bData.service_title;
                    document.getElementById('revClientName').value=bData.client_name;
                    window.currentReviewBooking=bData;setLinkReviewRating(5);return true;
                }
                showToast('Ошибка','Ссылка на отзыв недействительна');
            }
            const {data:{session}}=await sbClient.auth.getSession();
            if(session){const {data:isAdmin}=await sbClient.rpc('check_my_salon_admin',{p_salon_id:currentSalonId});if(isAdmin===true){setSessionRole('admin');await fetchAdminData();}}
            return false;
        }

        function setSessionRole(role) {
            currentRole = role;
            const authBtn = document.getElementById('navAuthLabel');
            if (role === 'admin') authBtn.innerHTML = '⚙️ Кабинет Админа';
            else if (role === 'master') authBtn.innerHTML = `💇‍♀️ ${currentMasterUser.name}`;
            else authBtn.innerHTML = '🔑 Вход';
        }

        function navigateTo(target) {
            ['viewClient', 'viewAuth', 'viewMasterLK', 'viewAdmin', 'viewReviewForm'].forEach(id => document.getElementById(id).classList.add('hidden'));
            const btnClient = document.getElementById('navBtnClient');
            const btnAuth = document.getElementById('navBtnAuth');
            btnClient.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all text-slate-300 hover:text-white';
            btnAuth.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all text-slate-300 hover:text-white flex items-center gap-1.5';

            if (target === 'client') {
                document.getElementById('viewClient').classList.remove('hidden');
                btnClient.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all bg-pink-600 text-white shadow';
                syncPublicBusySlots();
            } else if (target === 'auth') {
                btnAuth.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all bg-pink-600 text-white shadow flex items-center gap-1.5';
                if (currentRole === 'admin') { document.getElementById('viewAdmin').classList.remove('hidden'); fetchAdminData(); } 
                else if (currentRole === 'master') { 
                    document.getElementById('viewMasterLK').classList.remove('hidden'); 
                    document.getElementById('mChatIdInput').value = currentMasterUser.chat_id || '';
                    fetchMasterBookings(); renderMasterScheduleBlock(); initMasterServicesEditor(); 
                } 
                else { document.getElementById('viewAuth').classList.remove('hidden'); }
            }
        }

        async function handleUnifiedLogin() {
            const login = document.getElementById('authLoginInput').value.trim();
            const pass = document.getElementById('authPassInput').value.trim();
            const errEl = document.getElementById('authErrorMsg');
            const btn = document.getElementById('btnSubmitAuth');
            errEl.classList.add('hidden');

            if (!login || !pass) { errEl.textContent = 'Введите логин и пароль'; errEl.classList.remove('hidden'); return; }
            btn.textContent = 'Проверка...';

            if (sbClient && login.includes('@')) {
                const { data, error } = await sbClient.auth.signInWithPassword({ email: login, password: pass });
                if (!error && data?.session) {
                    const { data: isAdmin } = await sbClient.rpc('check_my_salon_admin', { p_salon_id: currentSalonId });
                    btn.innerHTML = '<span>Войти</span><i class="fa-solid fa-arrow-right-to-bracket text-pink-400"></i>';
                    if (isAdmin === true) {
                        setSessionRole('admin'); showToast('Вход выполнен', 'Панель администратора открыта'); navigateTo('auth'); return;
                    } else {
                        await sbClient.auth.signOut({scope:'local'});
                        errEl.textContent = 'У этого аккаунта нет прав администратора для данного салона';
                        errEl.classList.remove('hidden');
                        return;
                    }
                }
            }

            if (sbClient) {
                const { data, error } = await sbClient.rpc('login_master', { p_login: login, p_password: pass, p_salon_id: currentSalonId });
                if (!error && data && data.length > 0) {
                    currentMasterUser = { ...data[0], password: pass };
                    /* пароль мастера хранится только в памяти вкладки */
                    btn.innerHTML = '<span>Войти</span><i class="fa-solid fa-arrow-right-to-bracket text-pink-400"></i>';
                    setSessionRole('master'); showToast('Вход выполнен', `Добро пожаловать, ${data[0].name}!`); navigateTo('auth'); return;
                }
            }

            btn.innerHTML = '<span>Войти</span><i class="fa-solid fa-arrow-right-to-bracket text-pink-400"></i>';
            errEl.textContent = 'Неверный логин или пароль'; errEl.classList.remove('hidden');
        }

        async function logoutSession() {
            integratedCategories.reset();
            if (currentRole === 'admin' && sbClient) await sbClient.auth.signOut({scope:'local'});
            if (currentRole === 'master') { /* пароль не сохраняется */ currentMasterUser = null; }
            isCurrentUserSuperadmin = false;
            const saSec = document.getElementById('superadminSection');
            if (saSec) saSec.classList.add('hidden');
            setSessionRole('guest'); 
            document.getElementById('authLoginInput').value = ''; 
            document.getElementById('authPassInput').value = '';
            showToast('Выход', 'Вы вышли из системы'); 
            navigateTo('client');
        }

        async function handleMasterPhotoUpload(event) {
            const file = event.target.files[0];
            if (!file) return;
            if (!currentMasterUser || !currentMasterUser.id) { alert('Ошибка: Мастер не авторизован'); return; }
            const currentMasterId = currentMasterUser.id; 
            document.getElementById('photoUploadSpinner').classList.remove('hidden');

            try {
                if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size < 1 || file.size > 10 * 1024 * 1024) {
                    alert('Выберите JPG, PNG или WebP размером до 10 МБ.');
                    return;
                }
                const { data: permission, error: permissionError } = await sbClient.functions.invoke('master-avatar-upload', {
                    body: { login: currentMasterUser.login, password: currentMasterUser.password, salonId: currentSalonId, type: file.type, size: file.size }
                });
                if (permissionError || !permission || typeof permission.path !== 'string' || typeof permission.token !== 'string') {
                    throw new Error('Сервер не выдал разрешение на загрузку.');
                }
                if (!permission.path.startsWith('master_' + currentMasterId + '_')) throw new Error('Неверное разрешение.');
                const fileName = permission.path;
                const { error: uploadError } = await sbClient.storage.from('avatars').uploadToSignedUrl(fileName, permission.token, file, { cacheControl: '3600', contentType: file.type });
                if (uploadError) throw uploadError;
                const { data: publicUrlData } = sbClient.storage.from('avatars').getPublicUrl(fileName);
                const photoUrl = publicUrlData.publicUrl;
                
                const { error: dbError } = await sbClient.rpc('update_master_photo', {
                    p_login: currentMasterUser.login,
                    p_password: currentMasterUser.password,
                    p_salon_id: currentSalonId,
                    p_photo_url: photoUrl
                });
                                if (dbError) throw dbError;

                document.getElementById('masterProfileAvatar').src = photoUrl;
                currentMasterUser.photo_url = photoUrl;
                /* пароль мастера хранится только в памяти вкладки */
                if (typeof showToast === 'function') showToast('Успех', 'Фотография успешно обновлена!');

            } catch (error) {
                console.error('Ошибка при загрузке фото:', error);
                alert('Не удалось загрузить фото. Повторите вход в кабинет мастера и попробуйте ещё раз.');
            } finally {
                document.getElementById('photoUploadSpinner').classList.add('hidden');
                event.target.value = '';
            }
        }

        // ==========================================
        // БАЗА ДАННЫХ И СИНХРОНИЗАЦИЯ (С ОТЗЫВАМИ)
        // ==========================================
        async function fetchMastersFromSupabase() {
            if (!sbClient) return;
            
            // Отзывы не блокируют первичное получение каталога.
            const reviewPromise=Promise.resolve(sbClient.from('reviews').select('*').eq('salon_id', currentSalonId).order('created_at',{ascending:false})).catch(()=>({data:[]}));
            allReviews=[];

            let rawData, error;
            
            // Если вошел админ — тянем полную таблицу (чтобы видеть логины в админке)
            if (typeof currentRole !== 'undefined' && currentRole === 'admin') {
                const res = await sbClient.from('masters').select('*').eq('salon_id', currentSalonId);
                rawData = res.data;
                error = res.error;
            } else {
                // Если это гость или мастер — тянем только публичные карточки через безопасную функцию
                const res = await sbClient.rpc('get_public_masters', { p_salon_id: currentSalonId });
                rawData = res.data;
                error = res.error;
            }

            if (error) {
                console.error('Ошибка загрузки мастеров:', error);
                return false;
            }

            if (!Array.isArray(rawData)) return false;
            if (rawData) {
                mastersData = rawData.map(m => {
                    const mRevs = allReviews.filter(r => r.master_id === m.id);
                    const avg = mRevs.length ? mRevs.reduce((s, r) => s + r.rating, 0) / mRevs.length : 5.0;

                    return {
                        id: m.id, name: m.name, role: m.role || 'Мастер', login: m.login || '', password: m.password || '', chat_id: m.chat_id || '', photo_url: m.photo_url || '',
                        services: Array.isArray(m.services) ? m.services : [], schedule: m.schedule || {}, scheduleByDate: {},
                        avg_rating: avg, reviews_count: mRevs.length, reviews: mRevs
                    };
                });
            }
            
            mastersData.forEach(ensureMasterSchedule);
            filterCategory(currentCategory);
            const requestedSalon=currentSalonId;
            reviewPromise.then(({data})=>{if(currentSalonId!==requestedSalon||!Array.isArray(data))return;allReviews=data;for(const m of mastersData){const rows=data.filter(r=>r.master_id===m.id);m.reviews=rows;m.reviews_count=rows.length;m.avg_rating=rows.length?rows.reduce((a,r)=>a+Number(r.rating||0),0)/rows.length:5;}renderClientMasters();}).catch(()=>{});
            return true;
        }

        async function syncPublicBusySlots() {
            if (!sbClient) return false;
            pilotScheduleReady=false;
            mastersData.forEach(m => {
                calendarDays.forEach(d => {
                    const saved = (m.schedule && m.schedule[d.id]) ? m.schedule[d.id] : null;
                    m.scheduleByDate[d.id] = { isDayOff: saved ? !!saved.isDayOff : false, blockedHours: saved && Array.isArray(saved.blockedHours) ? [...saved.blockedHours] : [], busyHours: saved && Array.isArray(saved.blockedHours) ? [...saved.blockedHours] : [] };
                });
            });
            const { data, error } = await sbClient.rpc('get_public_busy_slots', { p_salon_id: currentSalonId });
            if (!error && Array.isArray(data)) {
                pilotScheduleReady=true;
                data.forEach(item => {
                    const m = mastersData.find(x => x.id === item.master_id || x.name.toLowerCase() === item.master_name?.toLowerCase());
                    if (m && m.scheduleByDate[item.date_id] && item.time_range) {
                        const parts = item.time_range.split(/[-–]/).map(s => parseInt(s.trim()));
                        if (parts.length === 2) {
                            for (let h = parts[0]; h < parts[1]; h++) {
                                if (!m.scheduleByDate[item.date_id].busyHours.includes(h)) m.scheduleByDate[item.date_id].busyHours.push(h);
                            }
                        }
                    }
                });
            }
            renderClientMasters(); if (selectedServiceTitle && pilotScheduleReady) renderModalTimeSlots();
            return pilotScheduleReady;
        }

        function openMasterBotChat(masterId) {
            const url = 'https://max.ru/' + BOT_USERNAME + '?start=' + encodeURIComponent(masterId);
            if (window.WebApp && typeof window.WebApp.openMaxLink === 'function') window.WebApp.openMaxLink(url);
            else window.open(url, '_blank');
        }

        async function saveMasterChatId() {
            if (!currentMasterUser || !sbClient) return;
            const cid = document.getElementById('mChatIdInput').value.trim();
            const { error } = await sbClient.rpc('update_master_chat_id', {
                p_login: currentMasterUser.login, p_password: currentMasterUser.password, p_salon_id: currentSalonId, p_chat_id: cid
            });
            if (error) { showToast('Ошибка', error.message); return; }
            currentMasterUser.chat_id = cid; /* пароль мастера хранится только в памяти вкладки */
            const m = mastersData.find(x => x.id === currentMasterUser.id); if (m) m.chat_id = cid;
            showToast('Успех', 'ID для уведомлений успешно сохранен');
        }

        async function sendBotNotification(master, dateLabel, timeRange, serviceTitle, clientName, clientPhone) {
            if (!sbClient || !master || !master.id) return;
            const salonLabel = currentSalonConfig && currentSalonConfig.name ? `\nСалон: ${currentSalonConfig.name}` : '';
            const text = `🔔 *НОВАЯ ЗАПИСЬ!*${salonLabel}\n\nУслуга: ${serviceTitle}\nВремя: ${dateLabel}, ${timeRange}\nКлиент: ${clientName} (${clientPhone})`;
            try {
                const { data, error } = await sbClient.rpc('notify_master_new_booking', {
                    p_master_id: master.id,
                    p_salon_id: currentSalonId,
                    p_text: text
                });
                if (error) {
                    console.error('Ошибка Supabase RPC уведомления:', error);
                } else if (data === 'OK') {
                    setTimeout(() => { showToast('Успех', 'Уведомление отправлено мастеру в MAX!'); }, 1000);
                }
            } catch (e) { console.error('Критическая ошибка уведомления:', e); }
        }

        // ==========================================
        // ЛК МАСТЕРА: РЕДАКТОР УСЛУГ И ЦЕН
        // ==========================================
        function initMasterServicesEditor() {
            renderCategoryOptions();
            if (!currentMasterUser) return;
            const m = mastersData.find(x => x.id === currentMasterUser.id);
            if (!m) return;
            currentEditingServices = JSON.parse(JSON.stringify(m.services || []));
            renderMasterServicesEditor();
        }

        function renderMasterServicesEditor() {
            const listEl = document.getElementById('masterServicesEditorList');
            if (currentEditingServices.length === 0) { listEl.innerHTML = '<div class="text-xs text-slate-400 py-2">Вы пока не оказываете ни одной услуги. Добавьте первую ниже.</div>'; return; }
            listEl.innerHTML = currentEditingServices.map((s, index) => {
                const catIcon = categoriesConfig.find(c => c.id === s.category)?.icon || '✨';
                const catTitle = categoriesConfig.find(c => c.id === s.category)?.title || s.category;
                return `
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-white border border-slate-200 rounded-xl shadow-xs">
                        <div class="flex-1">
                            <div class="text-[10px] font-bold text-pink-700">${escapeCategoryHtml(catIcon)} ${escapeCategoryHtml(catTitle)}</div>
                            <div class="text-sm font-extrabold text-slate-900">${s.title}</div>
                        </div>
                        <div class="flex items-center gap-1.5">
                            <input type="number" value="${s.price}" onchange="updateEditingService(${index}, 'price', this.value)" class="w-20 px-2 py-1.5 text-xs font-bold bg-slate-50 border border-slate-300 rounded-md text-slate-900">
                            <span class="text-xs text-slate-500 font-medium">₽</span>
                            <select onchange="updateEditingService(${index}, 'hours', this.value)" class="px-2 py-1.5 text-xs font-bold bg-slate-50 border border-slate-300 rounded-md">
                                <option value="1" ${s.hours == 1 ? 'selected' : ''}>1 ч.</option>
                                <option value="2" ${s.hours == 2 ? 'selected' : ''}>2 ч.</option>
                                <option value="3" ${s.hours == 3 ? 'selected' : ''}>3 ч.</option>
                            </select>
                            <button onclick="removeEditingService(${index})" class="w-8 h-8 flex items-center justify-center bg-rose-50 text-rose-600 rounded-md border border-rose-200 hover:bg-rose-100">
                                <i class="fa-solid fa-trash-can text-[10px]"></i>
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        function updateEditingService(index, field, value) { if (currentEditingServices[index]) currentEditingServices[index][field] = parseInt(value) || 0; }
        function removeEditingService(index) { currentEditingServices.splice(index, 1); renderMasterServicesEditor(); }

        function addServiceToMasterProfile() {
            const title = document.getElementById('mNewSvcTitle').value.trim();
            const cat = document.getElementById('mNewSvcCat').value;
            const price = parseInt(document.getElementById('mNewSvcPrice').value) || 0;
            const hours = parseInt(document.getElementById('mNewSvcHours').value) || 1;

            if (!title || price <= 0 || !categoriesConfig.some(c=>c.id===cat&&c.enabled)) { showToast('Ошибка', 'Введите название, стоимость и выберите доступную категорию.'); return; }
            const catIcon = categoriesConfig.find(c => c.id === cat)?.icon || '✨';
            currentEditingServices.push({ id: 'custom_' + Date.now(), category: cat, icon: catIcon, title: title, price: price, hours: hours });
            document.getElementById('mNewSvcTitle').value = ''; document.getElementById('mNewSvcPrice').value = '';
            renderMasterServicesEditor();
        }

        async function saveMasterServicesToSupabase() {
            if (!currentMasterUser || !sbClient) return;
            const btn = (typeof event !== 'undefined' && event && event.currentTarget) ? event.currentTarget : null;
            if (btn) btn.innerHTML = 'Сохранение...';
            const { error } = await sbClient.rpc('update_master_services', { p_login: currentMasterUser.login, p_password: currentMasterUser.password, p_services: currentEditingServices, p_salon_id: currentSalonId });
            if (btn) btn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i><span>Сохранить прайс-лист в базе</span>';
            if (error) { showToast('Ошибка', error.message); return; }

            const m = mastersData.find(x => x.id === currentMasterUser.id);
            if (m) m.services = JSON.parse(JSON.stringify(currentEditingServices));
            filterCategory(currentCategory); showToast('Прайс обновлен!', 'Цены и услуги успешно сохранены. Клиенты уже видят изменения.');
        }

        // ==========================================
        // ЛК МАСТЕРА: ГРАФИК И КЛИЕНТЫ
        // ==========================================
        function renderMasterScheduleBlock() {
            if (!currentMasterUser) return;
            const m = mastersData.find(x => x.id === currentMasterUser.id || x.login === currentMasterUser.login);
            if (!m) return;

            const dateObj = calendarDays.find(d => d.id === masterActiveDateId) || calendarDays[0];
            document.getElementById('masterSelectedDateTitle').textContent = dateObj.fullLabel;
            
            document.getElementById('masterDateStrip').innerHTML = calendarDays.map(d => {
                const isSel = d.id === masterActiveDateId; const isOff = m.scheduleByDate[d.id]?.isDayOff;
                return `<button onclick="selectMasterDate('${d.id}')" class="shrink-0 w-16 py-2 px-1 rounded-xl border flex flex-col items-center ${isSel ? 'bg-pink-600 text-white shadow' : 'bg-white border-slate-200'}">
                    <span class="text-[10px] font-bold uppercase ${isSel ? 'text-pink-100' : isOff ? 'text-rose-500' : 'text-slate-400'}">${d.relativeLabel}</span>
                    <span class="text-sm font-extrabold my-0.5">${d.dayNum}</span>
                    <span class="text-[9px] ${isOff ? 'text-rose-500 font-bold' : isSel ? 'text-pink-100' : 'text-slate-400'}">${isOff ? 'Выходной' : 'В смене'}</span>
                </button>`;
            }).join('');

            const sched = m.scheduleByDate[masterActiveDateId];
            const btnOff = document.getElementById('btnToggleMasterDayOff');
            const hoursBlock = document.getElementById('masterHoursBlock');

            if (sched.isDayOff) {
                document.getElementById('masterDayStatusText').innerHTML = '<span class="text-rose-600 font-extrabold">⛔ Выходной день</span>';
                btnOff.className = 'px-3 py-1.5 rounded-xl text-xs font-extrabold bg-emerald-600 text-white'; btnOff.innerHTML = '✅ Сделать рабочим днём';
                hoursBlock.classList.add('hidden');
            } else {
                document.getElementById('masterDayStatusText').innerHTML = '<span class="text-emerald-700 font-extrabold">✅ В смене (рабочий день)</span>';
                btnOff.className = 'px-3 py-1.5 rounded-xl text-xs font-extrabold bg-rose-50 text-rose-700 border border-rose-200'; btnOff.innerHTML = '⛔ Поставить выходной';
                hoursBlock.classList.remove('hidden');

                const clientBookedHours = [];
                masterBookingsList.filter(b => b.date_id === masterActiveDateId && b.status !== 'Отменена').forEach(b => {
                    if (b.time_range) {
                        const p = b.time_range.split(/[-–]/).map(s => parseInt(s.trim()));
                        if (p.length === 2) { for (let h = p[0]; h < p[1]; h++) clientBookedHours.push(h); }
                    }
                });

                document.getElementById('masterHoursGrid').innerHTML = WORK_HOURS.map(h => {
                    if (clientBookedHours.includes(h)) return `<button class="py-2 px-1 rounded-xl border border-purple-200 bg-purple-50 text-purple-800 text-[11px] font-bold flex flex-col items-center"><span>${formatHour(h)}</span><span class="text-[9px]">👤 Запись</span></button>`;
                    if (sched.blockedHours.includes(h)) return `<button onclick="toggleMasterHourBlock(${h})" class="py-2 px-1 rounded-xl border border-amber-300 bg-amber-100 text-amber-900 text-[11px] font-bold flex flex-col items-center"><span>${formatHour(h)}</span><span class="text-[9px]">🔒 Перерыв</span></button>`;
                    return `<button onclick="toggleMasterHourBlock(${h})" class="py-2 px-1 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 text-[11px] font-bold flex flex-col items-center"><span>${formatHour(h)}</span><span class="text-[9px]">✓ Свободно</span></button>`;
                }).join('');
            }
        }

        function selectMasterDate(dId) { masterActiveDateId = dId; renderMasterScheduleBlock(); }

        async function toggleCurrentMasterDayOff() {
            const m = mastersData.find(x => x.id === currentMasterUser.id);
            m.scheduleByDate[masterActiveDateId].isDayOff = !m.scheduleByDate[masterActiveDateId].isDayOff;
            if (sbClient) await sbClient.rpc('update_master_schedule', { p_login: currentMasterUser.login, p_password: currentMasterUser.password, p_date_id: masterActiveDateId, p_is_day_off: m.scheduleByDate[masterActiveDateId].isDayOff, p_blocked_hours: m.scheduleByDate[masterActiveDateId].blockedHours, p_salon_id: currentSalonId });
            if (!m.schedule) m.schedule = {}; m.schedule[masterActiveDateId] = { isDayOff: m.scheduleByDate[masterActiveDateId].isDayOff, blockedHours: m.scheduleByDate[masterActiveDateId].blockedHours };
            renderMasterScheduleBlock(); await syncPublicBusySlots(); showToast(m.scheduleByDate[masterActiveDateId].isDayOff ? 'Выходной установлен' : 'Смена открыта', '');
        }

        async function toggleMasterHourBlock(h) {
            const m = mastersData.find(x => x.id === currentMasterUser.id);
            const sched = m.scheduleByDate[masterActiveDateId];
            if (sched.blockedHours.includes(h)) sched.blockedHours = sched.blockedHours.filter(hour => hour !== h); else sched.blockedHours.push(h);
            if (sbClient) await sbClient.rpc('update_master_schedule', { p_login: currentMasterUser.login, p_password: currentMasterUser.password, p_date_id: masterActiveDateId, p_is_day_off: sched.isDayOff, p_blocked_hours: sched.blockedHours, p_salon_id: currentSalonId });
            if (!m.schedule) m.schedule = {}; m.schedule[masterActiveDateId] = { isDayOff: sched.isDayOff, blockedHours: sched.blockedHours };
            renderMasterScheduleBlock(); await syncPublicBusySlots();
        }

        async function fetchMasterBookings() {
            if (!currentMasterUser || !sbClient) return;
            const { data, error } = await sbClient.rpc('get_master_bookings_by_credentials', { p_login: currentMasterUser.login, p_password: currentMasterUser.password, p_salon_id: currentSalonId });
            if (!error && data) { masterBookingsList = data; renderMasterDashboard(); }
        }

        function filterMasterList(mode) {
            masterFilterMode = mode;
            renderMasterDashboard();
        }

        function renderMasterDashboard() {
            document.getElementById('masterDashName').textContent = currentMasterUser.name;
            document.getElementById('masterDashRole').textContent = currentMasterUser.role;
            document.getElementById('masterDashAvatar').textContent = currentMasterUser.name[0];

            if (currentMasterUser.photo_url) {
                document.getElementById('masterProfileAvatar').src = currentMasterUser.photo_url;
            }

            // ИСПРАВЛЕНИЕ: Принудительно ставим "Все", если остался старый статус
            if (masterFilterMode === 'TODAY') {
                masterFilterMode = 'ALL';
            }

            const activeCount = masterBookingsList.filter(b => b.status === 'Подтверждена').length;
            const earnedSum = masterBookingsList.filter(b => b.status === 'Выполнена').reduce((sum, b) => sum + (parseInt(b.price) || 0), 0);

            document.getElementById('masterStatActiveCount').textContent = activeCount;
            document.getElementById('masterStatEarnedSum').textContent = `${earnedSum.toLocaleString('ru-RU')} ₽`;

            const listEl = document.getElementById('masterBookingsList');
            
            // Безопасно прячем старые текстовые кнопки из заголовка
            const oldBtnToday = document.getElementById('btnMFilterToday');
            if (oldBtnToday) oldBtnToday.style.display = 'none';
            const oldBtnAll = document.getElementById('btnMFilterAll');
            if (oldBtnAll) oldBtnAll.style.display = 'none';

            // Находим все уникальные даты, на которые есть записи
            const uniqueDates = [...new Set(masterBookingsList.map(b => b.date_id))].sort();
            
            // --- 1. ОТРИСОВКА МИНИ-ЛЕНТЫ ДАТ ---
            let filterButtonsHTML = `
                <button onclick="filterMasterList('ALL')" class="shrink-0 py-2 px-3 rounded-xl border flex flex-col items-center justify-center ${masterFilterMode === 'ALL' ? 'bg-pink-600 text-white shadow border-pink-600' : 'bg-slate-50 text-slate-700 border-slate-200'}">
                    <span class="text-[10px] font-bold uppercase">Все</span>
                    <span class="text-xs font-extrabold mt-0.5">записи</span>
                </button>
            `;
            
            uniqueDates.forEach(dateId => {
                const dateObj = calendarDays.find(d => d.id === dateId) || { dayNum: dateId.split('-')[2], relativeLabel: dateId, dow: '' };
                const shortLabel = dateObj.relativeLabel === 'Сегодня' || dateObj.relativeLabel === 'Завтра' 
                    ? dateObj.relativeLabel 
                    : `${dateObj.dayNum} ${MONTHS[parseInt(dateId.split('-')[1])-1].slice(0,3)}`;
                
                const isSel = masterFilterMode === dateId;
                filterButtonsHTML += `
                    <button onclick="filterMasterList('${dateId}')" class="shrink-0 w-16 py-2 px-1 rounded-xl border flex flex-col items-center justify-center ${isSel ? 'bg-pink-600 text-white shadow border-pink-600' : 'bg-white text-slate-700 border-slate-200'}">
                        <span class="text-[10px] font-bold uppercase">${shortLabel}</span>
                        <span class="text-sm font-extrabold mt-0.5">${dateObj.dow || ''}</span>
                    </button>
                `;
            });
            
            // Аккуратно вставляем полосу кнопок перед списком, не удаляя заголовок
            let stripEl = document.getElementById('smartFilterStrip');
            if (!stripEl) {
                stripEl = document.createElement('div');
                stripEl.id = 'smartFilterStrip';
                stripEl.className = 'flex gap-2 overflow-x-auto no-scrollbar pb-3 w-full mt-2 border-b border-slate-100 mb-2';
                listEl.parentNode.insertBefore(stripEl, listEl);
            }
            stripEl.innerHTML = filterButtonsHTML;

            // --- 2. ФИЛЬТРАЦИЯ И ОТРИСОВКА СПИСКА ---
            const filtered = masterFilterMode === 'ALL' ? masterBookingsList : masterBookingsList.filter(b => b.date_id === masterFilterMode);

            if (filtered.length === 0) { listEl.innerHTML = `<div class="py-6 text-center text-xs text-slate-400">На этот период записей нет.</div>`; return; }

            const groupedBookings = {};
            filtered.forEach(b => {
                if (!groupedBookings[b.date_id]) groupedBookings[b.date_id] = [];
                groupedBookings[b.date_id].push(b);
            });

            let finalHTML = '';
            
            Object.keys(groupedBookings).sort().forEach(dateId => {
                const dateGroup = groupedBookings[dateId];
                const dateObj = calendarDays.find(d => d.id === dateId);
                const headerTitle = dateObj ? `📅 ${dateObj.dow}, ${dateObj.fullLabel}` : `📅 ${dateId}`;

                finalHTML += `
                    <div class="pt-2 pb-2 border-b-2 border-slate-100">
                        <h4 class="text-xs font-extrabold text-slate-900 mb-2">${headerTitle}</h4>
                `;

                finalHTML += dateGroup.map(b => {
                    const isCanceled = b.status === 'Отменена';
                    let badge = isCanceled ? 'bg-rose-100 text-rose-800' 
                              : b.status === 'Выполнена' ? 'bg-emerald-100 text-emerald-800' 
                              : 'bg-blue-100 text-blue-800'; 
                    
                    const cardOpacity = isCanceled ? 'opacity-50' : 'opacity-100';
                    const textStrike = isCanceled ? 'line-through text-slate-500' : 'text-slate-900';

                    return `
                        <div class="py-3 ${cardOpacity} transition-opacity duration-300">
                            <div class="flex items-center justify-between gap-2 mb-2">
                                <span class="text-[11px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">⏰ ${b.time_range}</span>
                                <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full ${badge}">${b.status}</span>
                            </div>
                            <div class="flex justify-between items-start mb-2">
                                <div>
                                    <div class="text-sm font-extrabold ${textStrike}">${b.client_name}</div>
                                    <div class="text-xs text-slate-600">${b.service_title} • <strong>${b.price} ₽</strong></div>
                                </div>
                                <a href="tel:${b.client_phone}" class="shrink-0 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-slate-100 text-slate-700 flex items-center gap-1 hover:bg-slate-200"><i class="fa-solid fa-phone"></i><span>Звонок</span></a>
                            </div>
                            <div class="flex gap-2 pt-1">
                                <button onclick="setMasterBookingStatus('${b.id}', 'Выполнена')" class="flex-1 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition" ${isCanceled ? 'disabled' : ''}>✓ Выполнена</button>
                                <button onclick="setMasterBookingStatus('${b.id}', 'Отменена')" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition" ${isCanceled ? 'disabled' : ''}>Отменить</button>
                            </div>
                        </div>
                    `;
                }).join('');
                
                finalHTML += `</div>`; 
            });

            listEl.innerHTML = finalHTML;
        }

        async function setMasterBookingStatus(bookingId, newStatus) {
            if (!sbClient) return;
            await sbClient.rpc('update_master_booking_status_by_credentials', { p_login: currentMasterUser.login, p_password: currentMasterUser.password, p_booking_id: bookingId, p_new_status: newStatus, p_salon_id: currentSalonId });
            const item = masterBookingsList.find(b => b.id === bookingId); 
            if (item) {
                item.status = newStatus;
                // АВТОМАТИЧЕСКАЯ ОТПРАВКА ССЫЛКИ НА ОТЗЫВ
                if (newStatus === 'Выполнена') {
                    const reviewLink = `${window.location.origin}/salon-straz/index.html?salon=${encodeURIComponent(currentSalonId)}&review=${item.id}`;
                    showToast('Запрос отзыва', `Ссылка на отзыв отправлена клиенту на номер ${item.client_phone}`);
                    // В будущем здесь можно добавить реальную функцию отправки SMS/WhatsApp
                }
            }
            renderMasterDashboard(); await syncPublicBusySlots(); renderMasterScheduleBlock();
        }

        // ==========================================
        // ДИНАМИЧЕСКИЙ КАТАЛОГ И КАРТОЧКИ МАСТЕРОВ
        // ==========================================
        function renderCategoryTabs() {
            const root=document.getElementById('categoryTabs'); root.replaceChildren();
            for(const c of categoriesConfig.filter(c=>c.enabled)) {
                const b=document.createElement('button'); b.type='button'; b.textContent=c.icon+' '+c.title;
                b.className='shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold transition '+(c.id===currentCategory?'bg-slate-900 text-white':'bg-slate-100 text-slate-700 hover:bg-pink-50');
                b.onclick=()=>{clientMasterId=null;filterCategory(c.id);}; root.append(b);
            }
        }

        function selectedClientMaster() {
            if(clientMasterSalon!==currentSalonId) return null;
            return mastersData.find(m=>m.id===clientMasterId && (m.services||[]).some(s=>s.category===currentCategory)) || null;
        }
        function selectClientMaster(id) {
            clientMasterSalon=currentSalonId;
            clientMasterId=mastersData.some(m=>m.id===id&&(m.services||[]).some(s=>s.category===currentCategory))?id:null;
            filterCategory(currentCategory);
        }
        function filterCategory(catId) {
            if (!categoriesConfig.some(c=>c.id===catId&&c.enabled)) return;
            currentCategory = catId; renderCategoryTabs(); renderClientMainDateStrip();
            const master=selectedClientMaster();
            if(!master)clientMasterId=null;
            const enabled=new Set(categoriesConfig.filter(c=>c.enabled).map(c=>c.id));
            const uniqueServices = new Map();
            (master?[master]:mastersData).forEach(m => {
                (m.services || []).forEach(s => {
                    if (!enabled.has(s.category)||(!master&&s.category!==currentCategory)) return;
                    const safeTitle = JSON.stringify([s.category,String(s.title||'').toLowerCase()]);
                    if (!uniqueServices.has(safeTitle)) { uniqueServices.set(safeTitle, { ...s, minPrice: s.price, maxPrice: s.price, masters: [m.id] }); }
                    else {
                        const ex = uniqueServices.get(safeTitle); ex.minPrice = Math.min(ex.minPrice, s.price); ex.maxPrice = Math.max(ex.maxPrice, s.price);
                        if(!ex.masters.includes(m.id)) ex.masters.push(m.id);
                    }
                });
            });
            dynamicCategoryServices = Array.from(uniqueServices.values());
            renderClientMasters(); renderClientServices();
        }
        function bookingMastersFor(title) {
            const safeTitle=String(title||'').toLowerCase();
            const master=selectedClientMaster();
            return (master?[master]:mastersData).filter(m=>(m.services||[]).some(s=>s.category===currentCategory&&String(s.title||'').toLowerCase()===safeTitle));
        }
        function chooseClientService(index) {
            const svc=dynamicCategoryServices[index];
            if(!svc)return;
            if(!categoriesConfig.some(c=>c.id===svc.category&&c.enabled))return;
            if(svc.category!==currentCategory){
                // The booking modal uses currentCategory; retain the selected master.
                filterCategory(svc.category);
            }
            openBookingModal(svc.title);
        }

        function renderClientMainDateStrip() {
            document.getElementById('clientMainDateStrip').innerHTML = calendarDays.map(d => {
                const sel = d.id === selectedDateId;
                return `<button onclick="selectDate('${d.id}')" class="shrink-0 w-16 py-2 px-1.5 rounded-xl border flex flex-col items-center ${sel ? 'bg-pink-600 text-white shadow' : 'bg-slate-50 text-slate-700 border-slate-200'}">
                    <span class="text-[10px] font-bold uppercase">${d.relativeLabel}</span>
                    <span class="text-sm font-extrabold">${d.dayNum}</span>
                </button>`;
            }).join('');
        }

        function selectDate(id) {
            selectedDateId = id;
            const cur = calendarDays.find(d => d.id === id);
            const titleEl = document.getElementById('clientSelectedDateTitle');
            if (titleEl && cur) titleEl.textContent = cur.fullLabel;
            renderClientMainDateStrip();
            renderClientMasters();
        }

        function pilotAvatarSource(m, preferFull=false) {
            const raw=String(m.photo_url||'');
            let live='';
            try {const u=new URL(raw);if(u.origin===SUPABASE_URL&&u.pathname.startsWith('/storage/v1/object/public/avatars/')&&!u.username&&!u.password)live=u.href;}catch{}
            if(!live)return '';
            if(preferFull)return live;
            try {
                const snap=window.pilotGetCatalog?.();
                if(snap&&mastersData.filter(x=>x.name===m.name).length===1){
                    const indexes=[...new Set(snap.masters.filter(x=>x.name===m.name&&(m.services||[]).some(s=>s.category===x.category)).map(x=>x.photo).filter(x=>x>=0))];
                    const photo=indexes.length===1?snap.photos[indexes[0]]:'';
                    if(typeof photo==='string'&&photo.length<=6500&&/^data:image\/webp;base64,[A-Za-z0-9+/=]+$/.test(photo))return photo;
                }
            }catch{}
            return live;
        }
        function pilotAvatarMarkup(m, size) {
            const src=pilotAvatarSource(m,size!=='small'), initial=escapeCategoryHtml(String(m.name||'?').slice(0,1));
            const cls=size==='small'?'w-8 h-8':'w-20 h-20';
            const initials=`<div class="${cls} rounded-full bg-pink-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-sm">${initial}</div>`;
            if(!src)return initials;
            return `<div class="relative ${cls} shrink-0">${initials}<img src="${escapeCategoryHtml(src)}" alt="" decoding="async" loading="lazy" class="absolute inset-0 ${cls} rounded-full object-cover border border-pink-200 shadow-sm" onerror="this.remove()"></div>`;
        }
        function renderClientMasters() {
            const container = document.getElementById('mastersHorizontalList');
            const filtered = mastersData.filter(m => (m.services || []).some(s => s.category === currentCategory));
            const active=selectedClientMaster();
            const reset=document.getElementById('clientAllMasters');
            reset.setAttribute('aria-pressed',String(!active));
            reset.classList.toggle('bg-slate-100',!active);
            document.getElementById('clientMasterHint').textContent=active?'Услуги мастера: '+active.name:'Все услуги категории';
            if (filtered.length === 0) { container.innerHTML = '<div class="text-xs text-slate-400 py-2">В этом зале пока нет назначенных мастеров.</div>'; return; }
            container.innerHTML = filtered.map((m,i) => {
                const sel=active?.id===m.id;
                const isDayOff = m.scheduleByDate[selectedDateId]?.isDayOff;
                const freeCount = WORK_HOURS.filter(h => !m.scheduleByDate[selectedDateId]?.busyHours.includes(h)).length;
                const rating = m.avg_rating ? m.avg_rating.toFixed(1) : '5.0';
                return `
                    <div class="shrink-0 w-44 bg-white rounded-2xl p-3 border shadow-xs transition ${sel?'border-pink-600 ring-2 ring-pink-500/30':'border-slate-200'}">
                        <button type="button" data-pick="${i}" aria-pressed="${sel}" class="w-full flex flex-col items-center gap-2 mb-2.5 text-center">
                            ${pilotAvatarMarkup(m,'normal')}
                            <div class="w-full overflow-hidden">
                                <div class="text-sm font-extrabold truncate text-slate-900">${escapeCategoryHtml(m.name)}</div>
                                <div class="text-xs text-amber-500 font-bold flex items-center justify-center gap-1 mt-0.5"><i class="fa-solid fa-star"></i> ${rating} <span class="text-slate-400 font-normal">(${m.reviews_count || 0})</span></div>
                                <span class="block mt-1 text-xs font-bold ${sel?'text-emerald-700':'text-pink-700'}">${sel?'✓ Выбран':'Услуги мастера'}</span>
                            </div>
                        </button>
                        <div class="text-[10px] ${isDayOff ? 'text-rose-600 font-bold' : 'text-emerald-700 font-semibold'} bg-slate-50 px-2 py-1.5 rounded-lg text-center truncate">
                            ${!pilotScheduleReady?'Расписание уточняется':isDayOff ? '⛔ Выходной' : `Свободно: ${freeCount} ч.`}
                        </div>
                        <button type="button" data-review="${i}" class="mt-2 w-full py-1.5 rounded-lg text-xs font-bold border border-slate-200">Отзывы</button>
                        <button type="button" data-chat="${i}" class="mt-2 w-full py-1.5 px-2 rounded-lg text-[10px] font-bold bg-pink-50 text-pink-700 border border-pink-200 hover:bg-pink-100 transition flex items-center justify-center gap-1">
                            <i class="fa-regular fa-comment-dots"></i><span>Написать мастеру</span>
                        </button>
                    </div>
                `;
            }).join('');
            container.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>selectClientMaster(filtered[Number(b.dataset.pick)].id));
            container.querySelectorAll('[data-review]').forEach(b=>b.onclick=()=>openMasterProfileModal(filtered[Number(b.dataset.review)].id));
            container.querySelectorAll('[data-chat]').forEach(b=>b.onclick=()=>openMasterBotChat(filtered[Number(b.dataset.chat)].id));
        }

        function renderClientServices() {
            const container = document.getElementById('servicesListContainer');
            if (dynamicCategoryServices.length === 0) { container.innerHTML = '<div class="text-xs text-slate-400">Прайс-лист формируется мастерами.</div>'; return; }
            container.innerHTML = dynamicCategoryServices.map((s,i) => {
                const priceLabel = s.minPrice < s.maxPrice ? `от ${s.minPrice.toLocaleString('ru-RU')} ₽` : `${s.minPrice.toLocaleString('ru-RU')} ₽`;
                const catTitle = categoriesConfig.find(c => c.id === s.category)?.title || s.category;
                return `
                <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex justify-between items-center gap-3">
                    <div>
                        <div class="text-[10px] font-bold text-pink-700 uppercase">${escapeCategoryHtml(categoriesConfig.find(c=>c.id===s.category)?.icon || s.icon || '')} ${escapeCategoryHtml(catTitle)}</div>
                        <h3 class="text-sm font-extrabold text-slate-900 mt-0.5">${escapeCategoryHtml(s.title)}</h3>
                        <div class="text-base font-extrabold text-slate-900 mt-1">${priceLabel}</div>
                    </div>
                    <button type="button" data-service-index="${i}" class="px-4 py-2.5 rounded-xl strass-gradient text-white text-xs font-bold shadow shrink-0">Выбрать</button>
                </div>
            `}).join('');
            container.querySelectorAll('[data-service-index]').forEach(b=>b.onclick=()=>chooseClientService(Number(b.dataset.serviceIndex)));
        }

        // ==========================================
        // ПРОФИЛЬ МАСТЕРА (ТОЛЬКО ЧТЕНИЕ)
        // ==========================================
        function openMasterProfileModal(masterId) {
            const m = mastersData.find(x => x.id === masterId);
            if (!m) return;
            currentProfileMasterId = masterId;

            document.getElementById('mpName').textContent = m.name;
            document.getElementById('mpRole').textContent = m.role;
            document.getElementById('mpRating').textContent = m.avg_rating ? m.avg_rating.toFixed(1) : '5.0';
            document.getElementById('mpReviewsCount').textContent = `(${m.reviews_count || 0} отзывов)`;

            const avatarImg = document.getElementById('mpAvatar');
            const avatarFall = document.getElementById('mpAvatarFallback');
            if (pilotAvatarSource(m)) {
                avatarImg.onerror=()=>{avatarImg.classList.add('hidden');avatarFall.textContent=String(m.name||'?')[0];avatarFall.classList.remove('hidden');};
                avatarImg.src = pilotAvatarSource(m);
                avatarImg.classList.remove('hidden');
                avatarFall.classList.add('hidden');
            } else {
                avatarFall.textContent = m.name[0];
                avatarImg.classList.add('hidden');
                avatarFall.classList.remove('hidden');
            }

            renderMasterReviewsList(m.reviews || []);
            document.getElementById('masterProfileModal').classList.remove('hidden');
        }

        function closeMasterProfileModal() {
            document.getElementById('masterProfileModal').classList.add('hidden');
            currentProfileMasterId = null;
        }

        function renderMasterReviewsList(reviewsList) {
            const container = document.getElementById('mpReviewsList');
            if (reviewsList.length === 0) {
                container.innerHTML = '<div class="text-xs text-slate-400 text-center py-5 bg-white rounded-xl border border-dashed border-slate-300">Отзывов пока нет. Будьте первыми!</div>';
                return;
            }
            container.innerHTML = reviewsList.map(r => {
                let starsHtml = '';
                for (let i = 1; i <= 5; i++) { starsHtml += `<i class="fa-solid fa-star ${i <= r.rating ? 'text-amber-400' : 'text-slate-200'}"></i>`; }
                const dateStr = new Date(r.created_at).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
                return `
                    <div class="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm">
                        <div class="flex items-center justify-between mb-2">
                            <div class="text-xs font-extrabold text-slate-900">${r.client_name}</div>
                            <div class="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-lg">${dateStr}</div>
                        </div>
                        <div class="text-[11px] mb-2">${starsHtml}</div>
                        <div class="text-xs text-slate-600 leading-relaxed">${r.comment || ''}</div>
                    </div>
                `;
            }).join('');
        }

        // ==========================================
        // ЛОГИКА ОТПРАВКИ ОТЗЫВА ПО ССЫЛКЕ
        // ==========================================
        function setLinkReviewRating(stars) {
            linkReviewRating = stars;
            const container = document.getElementById('linkStarSelector');
            container.innerHTML = '';
            for (let i = 1; i <= 5; i++) {
                if (i <= stars) {
                    container.innerHTML += `<i class="fa-solid fa-star cursor-pointer text-amber-400 hover:scale-110 transition-transform" onclick="setLinkReviewRating(${i})"></i>`;
                } else {
                    container.innerHTML += `<i class="fa-solid fa-star cursor-pointer text-slate-200 hover:text-amber-400 transition-colors" onclick="setLinkReviewRating(${i})"></i>`;
                }
            }
        }

        async function submitLinkReview() {
            const text = document.getElementById('revReviewText').value.trim();
            const b = window.currentReviewBooking;
            if (!b) return;
            
            const btn = (typeof event !== 'undefined' && event && event.currentTarget) ? event.currentTarget : null;
            if (btn) btn.textContent = 'Отправка...';

            const newReview = { master_id: b.master_id, client_name: b.client_name, rating: linkReviewRating, comment: text, salon_id: b.salon_id || currentSalonId };
            const { error } = await sbClient.from('reviews').insert([newReview]);
            
            if (error) {
                alert('Произошла ошибка при сохранении отзыва.');
                if (btn) btn.textContent = 'Отправить отзыв';
            } else {
                document.getElementById('viewReviewForm').innerHTML = `
                    <div class="bg-white rounded-[2rem] p-8 shadow-2xl border border-slate-200 text-center">
                        <div class="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-4xl mb-4 shadow-sm"><i class="fa-solid fa-check"></i></div>
                        <h2 class="text-2xl font-extrabold text-slate-900 mb-2">Спасибо!</h2>
                        <p class="text-sm text-slate-500 mb-6">Ваш отзыв успешно сохранен и поможет другим клиентам с выбором.</p>
                        <a href="?salon=${encodeURIComponent(currentSalonId)}" class="px-6 py-3 bg-slate-900 text-white font-bold rounded-xl shadow-lg">Перейти в салон</a>
                    </div>
                `;
            }
        }

        // ==========================================
        // ЛОГИКА ЗАПИСИ И МОДАЛЬНОЕ ОКНО
        // ==========================================
        function openBookingModal(svcTitle) {
            if(!pilotReady||!pilotScheduleReady||currentSalonConfig.is_active===false){showToast('Расписание','Нет подтверждённого расписания или салон отключён.');return;}
            selectedServiceTitle = svcTitle;
            const safeTitle = (svcTitle || '').toLowerCase();
            const availableMasters = bookingMastersFor(svcTitle);
            const workingMaster = availableMasters.find(m => !m.scheduleByDate[selectedDateId]?.isDayOff);
            selectedMasterId = workingMaster ? workingMaster.id : (availableMasters[0] ? availableMasters[0].id : null);
            selectedStartHour = null;

            const catTitle = categoriesConfig.find(c => c.id === currentCategory)?.title || currentCategory;
            document.getElementById('modalCategoryBadge').textContent = catTitle;
            document.getElementById('modalServiceTitle').textContent = svcTitle;
            document.getElementById('bookingErrorMsg').classList.add('hidden');

            renderModalDates(); renderModalMasters(availableMasters); renderModalTimeSlots();
            document.getElementById('bookingModal').classList.remove('hidden');
        }

        function closeBookingModal() { document.getElementById('bookingModal').classList.add('hidden'); }

        function renderModalDates() {
            const container = document.getElementById('modalDateSelector');
            const curDate = calendarDays.find(d => d.id === selectedDateId) || calendarDays[0];
            document.getElementById('modalSelectedDateBadge').textContent = curDate.fullLabel;
            container.innerHTML = calendarDays.map(d => {
                const sel = d.id === selectedDateId;
                return `<button type="button" onclick="selectModalDate('${d.id}')" class="shrink-0 w-16 py-2 px-1 rounded-xl border text-center flex flex-col items-center ${sel ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 border-slate-200'}">
                    <span class="text-[10px] font-bold">${d.relativeLabel}</span><span class="text-sm font-extrabold my-0.5">${d.dayNum}</span></button>`;
            }).join('');
        }

        function selectModalDate(dateId) { selectedDateId = dateId; selectedStartHour = null; renderModalDates(); openBookingModal(selectedServiceTitle); }

        function renderModalMasters(mastersList) {
            const container = document.getElementById('modalMastersSelector');
            if (mastersList.length === 0) { container.innerHTML = '<div class="col-span-2 text-xs text-rose-600">К этой услуге еще не прикреплены мастера.</div>'; return; }
            
            const safeTitle = (selectedServiceTitle || '').toLowerCase();
            
            container.innerHTML = mastersList.map(m => {
                const sel = m.id === selectedMasterId; const isOff = m.scheduleByDate[selectedDateId]?.isDayOff;
                const mSvc = (m.services || []).find(s => s.category === currentCategory && (s.title || '').toLowerCase() === safeTitle);
                const mPrice = mSvc ? `${mSvc.price} ₽` : '';
                return `
                    <button type="button" onclick="selectModalMaster('${m.id}')" class="p-2 rounded-xl border text-left flex items-center gap-2 ${sel ? 'border-pink-600 bg-pink-50 ring-2 ring-pink-500/20' : 'border-slate-200 bg-white'}">
                        ${pilotAvatarMarkup(m,'small')}
                        <div class="overflow-hidden">
                            <div class="text-xs font-extrabold truncate">${m.name}</div>
                            <div class="text-[10px] font-bold text-slate-500">${isOff ? '<span class="text-rose-600">⛔ Выходной</span>' : mPrice}</div>
                        </div>
                    </button>
                `;
            }).join('');

            const selectedMaster = mastersList.find(m => m.id === selectedMasterId);
            if (selectedMaster) {
                const selSvc = (selectedMaster.services || []).find(s => s.category === currentCategory && (s.title || '').toLowerCase() === safeTitle);
                if (selSvc) {
              document.getElementById('modalDurationHint').textContent = `${selSvc.hours} ч.`;
              if (typeof applyDiscountToModalPrice === 'function' && document.getElementById('loyaltyWidgetContainer') && !document.getElementById('loyaltyWidgetContainer').classList.contains('hidden')) {
                        if(typeof updateLoyaltyUI === 'function') updateLoyaltyUI();
                    } else {
                        document.getElementById('modalTotalPrice').textContent = `${selSvc.price.toLocaleString('ru-RU')} ₽`;
                    }
                }
            }
        }

        function selectModalMaster(id) {
            if(!bookingMastersFor(selectedServiceTitle).some(m=>m.id===id))return;
            selectedMasterId = id; selectedStartHour = null;
            const safeTitle = (selectedServiceTitle || '').toLowerCase();
            renderModalMasters(bookingMastersFor(selectedServiceTitle));
            renderModalTimeSlots();
        }

        function renderModalTimeSlots() {
            const container = document.getElementById('modalTimeSlots');
            const master = mastersData.find(m => m.id === selectedMasterId);
            if (!master) { container.innerHTML = '<div class="col-span-3 text-xs text-slate-400 text-center py-2">Выберите мастера</div>'; return; }
            const sched = master.scheduleByDate[selectedDateId] || { isDayOff: false, busyHours: [] };
            if (sched.isDayOff) { container.innerHTML = `<div class="col-span-3 bg-rose-50 border border-rose-200 rounded-xl p-3 text-center text-xs text-rose-800">У мастера в этот день выходной. Выберите другого мастера или дату!</div>`; return; }

            const safeTitle = (selectedServiceTitle || '').toLowerCase();
            const selSvc = (master.services || []).find(s => s.category === currentCategory && (s.title || '').toLowerCase() === safeTitle);
            const duration = selSvc ? (parseInt(selSvc.hours) || 1) : 1;

            container.innerHTML = WORK_HOURS.map(hour => {
                let isBusy = (hour + duration > CLOSING_HOUR);
                for (let h = hour; h < hour + duration; h++) { if (sched.busyHours.includes(h)) isBusy = true; }
                const isSel = selectedStartHour === hour;
                return `<button type="button" ${isBusy ? 'disabled' : ''} onclick="selectModalTime(${hour})"
                        class="py-2 px-1 rounded-xl border text-xs font-extrabold transition ${isBusy ? 'bg-slate-100 text-slate-300 line-through cursor-not-allowed' : isSel ? 'bg-pink-600 text-white shadow' : 'bg-white hover:border-pink-400'}">${formatHour(hour)}</button>`;
            }).join('');
        }

        function selectModalTime(hour) { selectedStartHour = hour; renderModalTimeSlots(); }

        async function submitBooking() {
            const bookingSalon=currentSalonId;
            const errEl=document.getElementById('bookingErrorMsg'),btn=document.getElementById('btnSubmitBooking');
            const fail=text=>{errEl.textContent=text;errEl.classList.remove('hidden');};
            if(btn.disabled)return;
            const name=document.getElementById('clientNameInput').value.trim(),phone=document.getElementById('clientPhoneInput').value.trim();
            const chosen={master:selectedMasterId,day:selectedDateId,hour:selectedStartHour,category:currentCategory,service:selectedServiceTitle};
            const master=mastersData.find(m=>m.id===chosen.master),dateObj=calendarDays.find(d=>d.id===chosen.day);
            const svc=master?.services?.find(s=>s.category===chosen.category&&String(s.title).toLowerCase()===String(chosen.service).toLowerCase());
            if(!pilotReady||!pilotScheduleReady||!master||!dateObj||!svc||!Number.isInteger(chosen.hour)||!name||phone.length<6){fail('Выберите время и заполните контакты.');return;}
            btn.disabled=true;btn.textContent='Проверяем расписание…';errEl.classList.add('hidden');
            let attempted=false, saved=false;
            try {
                const [sal,raw,busy]=await Promise.all([
                    pilotPublicRead('/rest/v1/salons?'+new URLSearchParams({id:'eq.'+bookingSalon,select:'id,is_active,service_categories'})),
                    pilotPublicRead('/rest/v1/rpc/get_public_masters',{p_salon_id:bookingSalon}),
                    pilotPublicRead('/rest/v1/rpc/get_public_busy_slots',{p_salon_id:bookingSalon})
                ]);
                if(!Array.isArray(sal)||sal.length!==1||sal[0].id!==bookingSalon||sal[0].is_active!==true||!Array.isArray(raw)||!Array.isArray(busy))throw Error('Салон недоступен или расписание не получено.');
                if(!parseIntegratedCategories(sal[0].service_categories).some(c=>c.enabled&&c.id===chosen.category))throw Error('Категория больше недоступна. Обновите страницу.');
                const fresh=raw.find(m=>m.id===chosen.master),freshSvc=fresh?.services?.find(s=>s.category===svc.category&&s.title===svc.title);
                const duration=Number(freshSvc?.hours),price=Number(freshSvc?.price),hour=chosen.hour;
                if(!freshSvc||freshSvc.price==null||!Number.isInteger(price)||price<0||price!==Number(svc.price)||duration!==Number(svc.hours)||!Number.isInteger(duration)||duration<1)throw Error('Услуга, цена или длительность изменились. Обновите страницу.');
                const daySchedule=fresh.schedule?.[chosen.day];
                if(daySchedule?.isDayOff||!WORK_HOURS.includes(hour)||hour+duration>CLOSING_HOUR)throw Error('Время недоступно. Выберите другое.');
                const blocked=Array.isArray(daySchedule?.blockedHours)?daySchedule.blockedHours.map(Number):[];
                if(Array.from({length:duration},(_,i)=>hour+i).some(h=>blocked.includes(h)))throw Error('Время заблокировано мастером.');
                for(const b of busy){if(b.date_id!==chosen.day||!(b.master_id===fresh.id||String(b.master_name||'').toLowerCase()===String(fresh.name||'').toLowerCase()))continue;const r=String(b.time_range||'').match(/^(\d{1,2}):00\s*[-–—]\s*(\d{1,2}):00$/);if(!r||hour<Number(r[2])&&Number(r[1])<hour+duration)throw Error('Время уже занято или не подтверждено.');}
                if(currentSalonId!==bookingSalon||selectedMasterId!==chosen.master||selectedDateId!==chosen.day||selectedStartHour!==chosen.hour||currentCategory!==chosen.category||selectedServiceTitle!==chosen.service)throw Error('Выбор изменился. Подтвердите запись заново.');
                const timeRangeStr=`${formatHour(hour)} – ${formatHour(hour+duration)}`;
                const bookingId='b'+Date.now()+'-'+crypto.randomUUID();
                btn.textContent='Отправляем запись…';pilotBookingWrite=true;attempted=true;
                let result;
                try {result=await sbClient.from('bookings').insert([{id:bookingId,client_name:name,client_phone:phone,category:freshSvc.category,service_title:freshSvc.title,master_id:fresh.id,master_name:fresh.name,date_id:chosen.day,date_label:dateObj.fullLabel,time_range:timeRangeStr,price,status:'Подтверждена',client_chat_id:getMessengerUserId(),salon_id:bookingSalon}]);}finally{pilotBookingWrite=false;}
                if(result.error){if(result.error.code==='23P01')throw Error('Время уже занято.');if(result.error.code==='42501')throw Error('Сервер отклонил запись: проверьте актуальность услуги и цену.');throw Error('Ответ сервера: '+(result.error.message||'неизвестная ошибка'));}
                saved=true;closeBookingModal();
                document.getElementById('clientActiveBookingBanner').classList.remove('hidden');
                document.getElementById('bannerBookingTitle').textContent=`Записаны: ${dateObj.relativeLabel} • ${fresh.name}`;
                document.getElementById('bannerBookingSub').textContent=`${freshSvc.title} (${timeRangeStr})`;
                showToast('Успех!','Запись сохранена.');
                pilotNotifyWrite=true;try{await sendBotNotification(fresh,dateObj.fullLabel,timeRangeStr,freshSvc.title,name,phone);}finally{pilotNotifyWrite=false;}
                await syncPublicBusySlots();
            }catch(e){if(saved){showToast('Запись сохранена','Не удалось обновить расписание или уведомление.');}else{fail((e.message||'Ошибка')+(attempted?' Если результат неясен, проверьте записи в рабочем кабинете перед повтором.':''));}}
            finally{btn.disabled=false;btn.innerHTML='<span>Подтвердить запись</span><i class="fa-solid fa-check"></i>';}
        }

       // ==========================================
        // ПАНЕЛЬ АДМИНИСТРАТОРА
        // ==========================================
        let isCurrentUserSuperadmin = false;

        async function fetchAdminData() { 
            await loadSalonConfig();
            await initSuperadminPanel();
            populateAdminBrandingUI();
            await fetchMastersFromSupabase(); // Обновляем список мастеров
            renderAdminMasters();             // Отрисовываем карточки мастеров
            await fetchBookingsFromSupabase();
        }

        async function initSuperadminPanel() {
            const sec = document.getElementById('superadminSection');
            if (!sec || !sbClient) return;
            const { data: isSuper, error } = await sbClient.rpc('check_my_superadmin');
            isCurrentUserSuperadmin = (!error && isSuper === true);
            if (isCurrentUserSuperadmin) {
                sec.classList.remove('hidden');
                updateNewSalonUrlPreview();
                await fetchSuperadminSalons();
            } else {
                sec.classList.add('hidden');
            }
        }

        function toggleSuperadminSection() {
            const wrapper = document.getElementById('superadminWrapper');
            const icon = document.getElementById('superadminChevron');
            wrapper.classList.toggle('hidden');
            if (!wrapper.classList.contains('hidden')) {
                icon.style.transform = 'rotate(180deg)';
                fetchSuperadminSalons();
            } else {
                icon.style.transform = 'rotate(0deg)';
            }
        }

        function updateNewSalonUrlPreview() {
            const raw = (document.getElementById('saNewSalonId')?.value || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
            const el = document.getElementById('saNewSalonUrlPreview');
            if (!el) return;
            el.textContent = raw ? `MAX: ${getSalonMaxUrl(raw)}` : `MAX: https://max.ru/${BOT_USERNAME}?start=salon_...`;
        }

        async function fetchSuperadminSalons() {
            if (!sbClient || !isCurrentUserSuperadmin) return;
            const listEl = document.getElementById('superadminSalonsList');
            const countEl = document.getElementById('superadminSalonsCount');
            if (!listEl) return;

            const { data, error } = await sbClient.rpc('superadmin_list_salons');
            if (error) {
                console.error('Ошибка загрузки салонов:', error);
                listEl.innerHTML = `<div class="text-xs text-rose-400 bg-rose-950/50 border border-rose-800 rounded-xl p-3">Не удалось загрузить список салонов. Выполните SQL-скрипт для суперадминки в Supabase.</div>`;
                return;
            }

            await renderFastModeAdmin(listEl);
            const salons = data || [];
            if (countEl) countEl.textContent = salons.length;
            if (salons.length === 0) {
                listEl.innerHTML = '<div class="text-xs text-slate-400 text-center py-3">Салонов пока нет.</div>';
                return;
            }

            const baseUrl = `${window.location.origin}/salon-straz/index.html`;
            listEl.innerHTML = salons.map(s => {
                const salonUrl = `${baseUrl}?salon=${encodeURIComponent(s.id)}`;
                const maxSalonUrl = getSalonMaxUrl(s.id);
                const isCurrent = s.id === currentSalonId;
                const isActive = s.is_active !== false;
                const dotColor = sanitizeHex(s.color_primary, '#db2777');
                const adminsText = s.admin_emails ? s.admin_emails : 'только суперадмин';
                const safeName = (s.name || s.id).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');

                return `
                    <div class="bg-slate-900 p-3.5 rounded-xl border ${isCurrent ? 'border-amber-400/70' : 'border-slate-700'} space-y-2.5">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div class="flex items-center gap-2.5 overflow-hidden">
                                <span class="w-4 h-4 rounded-full shrink-0 border border-white/40" style="background-color: ${dotColor};"></span>
                                <div class="overflow-hidden">
                                    <div class="text-sm font-extrabold text-white truncate flex items-center gap-1.5">
                                        <span>${s.name || s.id}</span>
                                        ${isCurrent ? '<span class="text-[9px] px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 font-bold">ОТКРЫТ</span>' : ''}
                                    </div>
                                    <div class="text-[10px] text-slate-400 truncate">ID: <strong class="text-slate-200">${s.id}</strong> • Мастеров: ${s.masters_count || 0} • Заявок: ${s.bookings_count || 0}</div>
                                    <div class="text-[10px] text-slate-400 truncate">Админы: ${adminsText}</div>
                                </div>
                            </div>
                            <span class="self-start sm:self-center text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${isActive ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}">
                                ${isActive ? '● Активен' : '● Приостановлен'}
                            </span>
                        </div>
                        <div class="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-800">
                            <a href="${salonUrl}" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 transition">
                                <i class="fa-solid fa-arrow-up-right-from-square mr-1"></i>Перейти
                            </a>
                            <button type="button" onclick="copyTextToClipboard('${maxSalonUrl}', 'MAX-ссылка салона скопирована')" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-indigo-500 text-white hover:bg-indigo-400 transition">
                                <i class="fa-solid fa-paper-plane mr-1"></i>MAX-ссылка
                            </button>
                            <button type="button" onclick="copyTextToClipboard('${salonUrl}', 'Веб-ссылка салона скопирована')" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700 transition">
                                <i class="fa-regular fa-copy mr-1"></i>Веб-ссылка
                            </button>
                            ${s.id !== 'straz' ? `
                                <button type="button" onclick="toggleSalonActiveFromSuperadmin('${s.id}', ${!isActive})" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold ${isActive ? 'bg-amber-500/15 text-amber-300 hover:bg-amber-500/25' : 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30'} transition">
                                    ${isActive ? '⏸ Приостановить' : '▶ Включить'}
                                </button>
                                <button type="button" onclick="deleteSalonFromSuperadmin('${s.id}', '${safeName}')" class="ml-auto px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-rose-500/15 text-rose-300 hover:bg-rose-600 hover:text-white transition">
                                    <i class="fa-solid fa-trash-can"></i>
                                </button>
                            ` : ''}
                        </div>
                    </div>
                `;
            }).join('');
        }

        async function renderFastModeAdmin(listEl) {
            if (!isCurrentUserSuperadmin || currentRole!=='admin') return;
            let panel=document.getElementById('strazFastModePanel');
            if (!panel) {
                panel=document.createElement('div'); panel.id='strazFastModePanel';
                panel.className='bg-slate-900 border border-slate-700 rounded-xl p-3 mb-3 space-y-2 text-white';
                panel.innerHTML='<div class="font-bold text-sm">Быстрая загрузка · все салоны</div><div class="text-xs text-slate-300">Управляет быстрой загрузкой приложения. Отключение не останавливает запись и обновление каталогов.</div><button type="button" class="w-full rounded-lg bg-slate-700 p-2 text-sm font-bold" disabled>Загрузка настройки…</button><div class="text-xs text-slate-300" role="status"></div>';
                listEl.before(panel);
            }
            let legacyLink=panel.querySelector('[data-legacy-link]');
            if(!legacyLink){
                legacyLink=document.createElement('a');legacyLink.dataset.legacyLink='1';
                legacyLink.className='block text-center text-xs text-slate-300 underline py-2';
                legacyLink.textContent='Открыть резервную версию текущего салона';
                panel.append(legacyLink);
            }
            legacyLink.href='index-legacy.html?salon='+encodeURIComponent(currentSalonId);
            const btn=panel.querySelector('button'),status=panel.querySelector('[role=status]');
            btn.disabled=true;btn.onclick=null;
            function display(enabled){
                btn.textContent=enabled?'Быстрая загрузка включена — отключить':'Стандартный режим — включить быструю загрузку';
                btn.className='w-full rounded-lg p-2 text-sm font-bold '+(enabled?'bg-emerald-700':'bg-slate-700');
                btn.disabled=false;
                btn.onclick=async()=>{
                    if(!isCurrentUserSuperadmin||currentRole!=='admin'||!confirm((enabled?'Отключить':'Включить')+' быструю загрузку для всех салонов?'))return;
                    btn.disabled=true;status.textContent='Сохранение…';
                    try{
                        const r=await sbClient.rpc('straz_set_fast_mode_v1',{p_enabled:!enabled});
                        if(r.error||r.data!==!enabled)throw Error('Изменение не подтверждено');
                        if(!isCurrentUserSuperadmin||currentRole!=='admin')return;
                        status.textContent='Режим сохранён. Витрины обновятся автоматически; для старого кеша возможна задержка.';
                        display(r.data);
                    }catch(e){status.textContent='Не удалось подтвердить режим. Откройте раздел заново.';btn.disabled=true;}
                };
            }
            try{const r=await sbClient.rpc('straz_fast_mode_v1');if(r.error||typeof r.data!=='boolean')throw Error();if(!isCurrentUserSuperadmin||currentRole!=='admin')return;status.textContent='';display(r.data);}
            catch{status.textContent='Не удалось получить режим. Откройте раздел повторно.';btn.disabled=true;}
        }

        async function createSalonFromSuperadmin() {
            if (!sbClient || !isCurrentUserSuperadmin) return;
            const idInput = document.getElementById('saNewSalonId');
            const nameInput = document.getElementById('saNewSalonName');
            const hoursInput = document.getElementById('saNewSalonHours');
            const themeSelect = document.getElementById('saNewSalonTheme');
            const emailInput = document.getElementById('saNewSalonEmail');

            const salonId = (idInput.value || '').trim().toLowerCase();
            const salonName = (nameInput.value || '').trim();
            const workHours = (hoursInput.value || '').trim() || '09:00 – 21:00';
            const themePreset = themeSelect.value || 'straz';
            const adminEmail = (emailInput.value || '').trim().toLowerCase();

            if (!/^[a-z0-9_-]{2,40}$/.test(salonId)) {
                showToast('Ошибка ID', 'Используйте от 2 до 40 латинских букв, цифр, дефис или _ (например: test1).');
                return;
            }
            if (!salonName) {
                showToast('Ошибка', 'Введите название салона.');
                return;
            }

            const theme = SALON_THEMES[themePreset] || SALON_THEMES.straz;
            const btn = document.getElementById('btnSaCreateSalon');
            btn.innerHTML = '<span>Создание...</span>';

            const { data, error } = await sbClient.rpc('superadmin_create_salon', {
                p_salon_id: salonId,
                p_name: salonName,
                p_admin_email: adminEmail || null,
                p_work_hours: workHours,
                p_theme_preset: themePreset,
                p_color_primary: theme.primary,
                p_color_grad_start: theme.gradStart,
                p_color_grad_end: theme.gradEnd
            });

            btn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i><span>Создать салон и получить ссылку</span>';

            if (error) {
                console.error('Ошибка создания салона:', error);
                showToast('Ошибка', error.message || 'Не удалось создать салон');
                return;
            }

            idInput.value = '';
            nameInput.value = '';
            emailInput.value = '';
            updateNewSalonUrlPreview();
            await fetchSuperadminSalons();

            const createdMaxUrl = getSalonMaxUrl(salonId);
            copyTextToClipboard(createdMaxUrl, `Салон «${salonName}» создан! MAX-ссылка скопирована.`);
        }

        async function toggleSalonActiveFromSuperadmin(salonId, newStatus) {
            if (!sbClient || !isCurrentUserSuperadmin) return;
            const { error } = await sbClient.rpc('superadmin_toggle_salon', {
                p_salon_id: salonId,
                p_is_active: newStatus
            });
            if (error) { showToast('Ошибка', error.message); return; }
            showToast('Готово', newStatus ? 'Салон снова активен' : 'Онлайн-запись в салон приостановлена');
            await fetchSuperadminSalons();
            if (salonId === currentSalonId) await loadSalonConfig();
        }

        async function deleteSalonFromSuperadmin(salonId, salonName) {
            if (!sbClient || !isCurrentUserSuperadmin) return;
            if (!confirm(`Удалить салон «${salonName}» (${salonId}) вместе со всеми его мастерами, заявками и настройками?`)) return;
            const { error } = await sbClient.rpc('superadmin_delete_salon', { p_salon_id: salonId });
            if (error) { showToast('Ошибка', error.message); return; }
            showToast('Удалено', `Салон «${salonName}» удалён`);
            if (salonId === currentSalonId) {
                window.location.href = `/salon-straz/index.html?salon=straz`;
                return;
            }
            await fetchSuperadminSalons();
        }

        function copyTextToClipboard(text, successMsg) {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(() => {
                    showToast('Скопировано', successMsg || 'Скопировано в буфер обмена');
                }).catch(() => {
                    showToast('Готово', text);
                });
            } else {
                const ta = document.createElement('textarea');
                ta.value = text;
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
                showToast('Скопировано', successMsg || 'Скопировано');
            }
        }

        function toggleBrandingAdminSection() {
            const wrapper = document.getElementById('adminBrandingWrapper');
            const icon = document.getElementById('adminBrandingChevron');
            wrapper.classList.toggle('hidden');
            if (!wrapper.classList.contains('hidden')) {
                icon.style.transform = 'rotate(180deg)';
                populateAdminBrandingUI();
            } else {
                icon.style.transform = 'rotate(0deg)';
            }
        }

        function populateAdminBrandingUI() {
            const nameInput = document.getElementById('adminSalonNameInput');
            const hoursInput = document.getElementById('adminSalonHoursInput');
            const cPrimary = document.getElementById('adminColorPrimary');
            const cStart = document.getElementById('adminColorGradStart');
            const cEnd = document.getElementById('adminColorGradEnd');
            const shareInput = document.getElementById('adminSalonShareUrl');

            if (!nameInput) return;
            nameInput.value = currentSalonConfig.name || '';
            hoursInput.value = currentSalonConfig.work_hours || '08:00 – 21:00';
            cPrimary.value = sanitizeHex(currentSalonConfig.color_primary, '#db2777');
            cStart.value = sanitizeHex(currentSalonConfig.color_grad_start, '#581c87');
            cEnd.value = sanitizeHex(currentSalonConfig.color_grad_end, '#be185d');

            const maxInput = document.getElementById('adminSalonMaxUrl');
            if (maxInput) {
                maxInput.value = getSalonMaxUrl(currentSalonId);
            }
            if (shareInput) {
                shareInput.value = `${window.location.origin}/salon-straz/index.html?salon=${encodeURIComponent(currentSalonId)}`;
            }
            renderThemePresetsGrid();
            updateBrandingPreview();
        }

        function renderThemePresetsGrid() {
            const grid = document.getElementById('adminThemePresetsGrid');
            if (!grid) return;
            grid.innerHTML = Object.entries(SALON_THEMES).map(([key, t]) => {
                const isSelected = currentSalonConfig.theme_preset === key;
                return `
                    <button type="button" onclick="selectThemePreset('${key}')" class="p-2.5 rounded-xl border text-left transition flex items-center gap-2.5 ${isSelected ? 'border-slate-900 bg-slate-100 ring-2 ring-slate-900/15' : 'border-slate-200 bg-white hover:border-slate-400'}">
                        <span class="w-7 h-7 rounded-full shrink-0 shadow-sm border border-white" style="background: linear-gradient(135deg, ${t.gradStart}, ${t.primary});"></span>
                        <span class="text-[11px] font-bold text-slate-800 leading-tight">${t.label}</span>
                    </button>
                `;
            }).join('');
        }

        function selectThemePreset(presetKey) {
            const t = SALON_THEMES[presetKey];
            if (!t) return;
            currentSalonConfig.theme_preset = presetKey;
            document.getElementById('adminColorPrimary').value = t.primary;
            document.getElementById('adminColorGradStart').value = t.gradStart;
            document.getElementById('adminColorGradEnd').value = t.gradEnd;
            renderThemePresetsGrid();
            updateBrandingPreview();
        }

        function onCustomColorInput() {
            currentSalonConfig.theme_preset = 'custom';
            renderThemePresetsGrid();
            updateBrandingPreview();
        }

        function updateBrandingPreview() {
            const nameVal = document.getElementById('adminSalonNameInput')?.value.trim() || 'Мой салон';
            const hoursVal = document.getElementById('adminSalonHoursInput')?.value.trim() || '08:00 – 21:00';
            const p = document.getElementById('adminColorPrimary')?.value || '#db2777';
            const gs = document.getElementById('adminColorGradStart')?.value || '#581c87';
            const ge = document.getElementById('adminColorGradEnd')?.value || '#be185d';
            const gm = mixHex(gs, ge, 0.45);

            const card = document.getElementById('brandingPreviewCard');
            const pName = document.getElementById('previewSalonName');
            const pHours = document.getElementById('previewWorkHours');
            const pBtn = document.getElementById('previewAccentBtn');

            if (card) card.style.background = `linear-gradient(135deg, ${gs} 0%, ${gm} 50%, ${ge} 100%)`;
            if (pName) pName.textContent = nameVal.toUpperCase();
            if (pHours) pHours.textContent = hoursVal;
            if (pBtn) pBtn.style.backgroundColor = p;
        }

        async function saveSalonBranding() {
            if (!sbClient||currentRole!=='admin'||pilotBrandWrite) {showToast('Нет доступа','Оформление доступно администратору текущего салона');return;}
            const id=currentSalonId;
            let draft;
            try{draft=integratedCategories.draft(id);}catch(e){showToast('Категории',e.message);return;}
            const payload={
                name:document.getElementById('adminSalonNameInput').value.trim(),
                work_hours:document.getElementById('adminSalonHoursInput').value.trim()||'08:00 – 21:00',
                theme_preset:currentSalonConfig.theme_preset||'custom',
                color_primary:document.getElementById('adminColorPrimary').value,
                color_grad_start:document.getElementById('adminColorGradStart').value,
                color_grad_end:document.getElementById('adminColorGradEnd').value
            };
            if(!payload.name){showToast('Ошибка','Введите название салона');return;}
            if(draft)payload.service_categories=draft.next;
            if(!confirm('Сохранить оформление и изменённые категории текущего салона?'))return;
            const btn=document.getElementById('btnSaveSalonBranding');
            pilotBrandWrite=true;btn.disabled=true;btn.textContent='Сохранение...';integratedCategories.lock(true);
            try{
                const allowed=await sbClient.rpc('check_my_salon_admin',{p_salon_id:id});
                if(allowed.error||allowed.data!==true||currentRole!=='admin'||currentSalonId!==id)throw Error('Нет прав администратора');
                let q=sbClient.from('salons').update(payload).eq('id',id);
                if(draft)q=draft.original==null?q.is('service_categories',null):q.eq('service_categories',JSON.stringify(draft.original));
                const {data,error}=await q.select('id,service_categories');
                if(error||!Array.isArray(data)||data.length!==1||data[0].id!==id)throw Error('Сохранение не подтверждено. Возможно, настройки изменены другим администратором.');
                if(currentSalonId!==id||currentRole!=='admin')return;
                currentSalonConfig={...currentSalonConfig,...payload,service_categories:data[0].service_categories};
                applySalonIdentity(currentSalonConfig);applyCategoryConfig(data[0].service_categories);filterCategory(currentCategory);
                if(draft)integratedCategories.accept(id,data[0].service_categories);
                showToast('Готово!','Оформление и категории сохранены. При изменении данных витрина обновляется автоматически.');
            }catch(e){showToast('Ошибка',e.message||'Не удалось сохранить настройки');}
            finally{pilotBrandWrite=false;btn.disabled=false;btn.textContent='Сохранить оформление салона';integratedCategories.lock(false);}
        }

        function copySalonMaxUrl() {
            const input = document.getElementById('adminSalonMaxUrl');
            if (!input) return;
            copyTextToClipboard(input.value, 'MAX-ссылка для клиентов скопирована');
        }

        function copySalonShareUrl() {
            const input = document.getElementById('adminSalonShareUrl');
            if (!input) return;
            copyTextToClipboard(input.value, 'Веб-ссылка салона скопирована');
        }

        function renderAdminMasters() {
            const container = document.getElementById('adminMastersFullList');
            if (!container) return;
            
            if (mastersData.length === 0) {
                container.innerHTML = '<div class="col-span-full text-xs text-slate-400 py-4 text-center">Мастера еще не добавлены.</div>';
                return;
            }

            container.innerHTML = mastersData.map(m => `
                <div class="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center gap-3 shadow-sm relative group pr-12">
                    ${m.photo_url 
                        ? `<img src="${m.photo_url}" class="w-12 h-12 rounded-full object-cover border border-pink-200 shadow-sm">` 
                        : `<div class="w-12 h-12 rounded-full bg-pink-600 text-white font-bold text-lg flex items-center justify-center shadow-sm">${m.name[0]}</div>`
                    }
                    <div class="flex-1 overflow-hidden">
                        <div class="text-sm font-extrabold text-slate-900 truncate">${m.name}</div>
                        <div class="text-[10px] font-bold text-pink-700 bg-pink-50 inline-block px-2 py-0.5 rounded mt-0.5">${m.role}</div>
                        <div class="text-[10px] text-slate-500 mt-1">Логин: <strong class="text-slate-700">${m.login}</strong></div>
                    </div>
                    <div class="text-center shrink-0 bg-white px-2 py-1.5 rounded-lg border border-slate-100">
                        <div class="text-xs font-extrabold text-amber-500"><i class="fa-solid fa-star"></i> ${m.avg_rating ? m.avg_rating.toFixed(1) : '5.0'}</div>
                        <div class="text-[9px] text-slate-400 mt-0.5">${m.reviews_count || 0} отз.</div>
                    </div>
                    
                    <!-- Кнопка удаления -->
                    <button onclick="deleteMasterFromSupabase('${m.id}', '${(m.name || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;')}')" class="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-rose-100 text-rose-600 hover:bg-rose-600 hover:text-white flex items-center justify-center transition shadow-sm opacity-100 sm:opacity-0 sm:group-hover:opacity-100">
                        <i class="fa-solid fa-trash-can text-xs"></i>
                    </button>
                </div>
            `).join('');
        }

        async function deleteMasterFromSupabase(masterId, masterName) {
            if (!confirm(`Вы уверены, что хотите безвозвратно удалить мастера "${masterName}"?`)) return;
            if (!sbClient) return;

            const { error } = await sbClient.from('masters').delete().eq('id', masterId).eq('salon_id', currentSalonId);

            if (error) {
                showToast('Ошибка', 'Не удалось удалить мастера. Проверьте права доступа в БД.');
                console.error(error);
                return;
            }

            showToast('Успех', `Мастер ${masterName} успешно удален.`);
            await fetchMastersFromSupabase();
            renderAdminMasters(); // Перерисовываем список
        }

        async function saveNewMasterToSupabase() {
            const name = document.getElementById('newMasterName').value.trim();
            const role = document.getElementById('newMasterRole').value.trim() || 'Мастер';
            const login = document.getElementById('newMasterLogin').value.trim().toLowerCase();
            const password = document.getElementById('newMasterPass').value.trim();
            if (!name || !login || !password) { showToast('Ошибка', 'Заполните имя, логин и пароль.'); return; }

            const btn = (typeof event !== 'undefined' && event && event.currentTarget) ? event.currentTarget : null;
            if(btn) btn.innerHTML = 'Сохранение...';

            if (sbClient) {
                await sbClient.from('masters').insert([{ id: 'm_' + Date.now(), name, role, login, password, services: [], schedule: {}, chat_id: '', salon_id: currentSalonId }]);
            }
            
            document.getElementById('newMasterName').value = ''; document.getElementById('newMasterLogin').value = ''; document.getElementById('newMasterPass').value = '123456';
            
            await fetchMastersFromSupabase(); 
            renderAdminMasters();
            
            if(btn) btn.innerHTML = 'Сохранить в базу';
            showToast('Успех', 'Мастер зарегистрирован.');
        }

        async function fetchBookingsFromSupabase() {
            if (!sbClient) return;
            const { data, error } = await sbClient.from('bookings').select('*').eq('salon_id', currentSalonId).order('created_at', { ascending: false });
            if (data && !error) {
                document.getElementById('adminBookingsList').innerHTML = data.map(b => {
                    let badge = b.status === 'Отменена' ? 'bg-rose-100 text-rose-800 line-through' : b.status === 'Выполнена' ? 'bg-sky-100 text-sky-800' : 'bg-emerald-100 text-emerald-800';
                    return `<div class="py-3 flex justify-between gap-3 border-b border-slate-100"><div>
                            <div class="flex items-center gap-2 mb-1"><span class="text-xs font-extrabold px-2.5 py-0.5 rounded-full ${badge}">${b.status}</span><span class="text-xs font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded">📅 ${b.date_label} • ${b.time_range}</span></div>
                            <div class="text-sm font-extrabold">${b.client_name} (${b.client_phone})</div><div class="text-xs text-slate-700">${b.service_title} • Мастер: <strong>${b.master_name}</strong> • ${b.price} ₽</div></div></div>`;
                }).join('');
            }
        }

        let toastTimer = null;
        function showToast(title, msg) {
            const t = document.getElementById('toastNotification');
            document.getElementById('toastTitle').textContent = title; document.getElementById('toastMessage').textContent = msg;
            t.classList.remove('hidden');
            if (toastTimer) clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add('hidden'), 4000);
        }
   // ==========================================
        // ЗАЩИТА ОТ СЛУЧАЙНОГО СВОРАЧИВАНИЯ И КНОПКИ «НАЗАД»
        // ==========================================
        let lastBackPressTime = 0;
        let touchStartY = 0;
        let touchStartX = 0;

        function getMaxWebApp() {
            return window.WebApp || window.MaxWebApp || (window.Telegram && window.Telegram.WebApp) || null;
        }

        function pushBackGuard() {
            try {
                window.history.pushState({ appGuard: true }, '', window.location.href);
            } catch (e) {}
        }

        function syncMaxBackButton() {
            const wa = getMaxWebApp();
            if (!wa || !wa.BackButton) return;
            const mpModal = document.getElementById('masterProfileModal');
            const bModal = document.getElementById('bookingModal');
            const clientView = document.getElementById('viewClient');
            const reviewView = document.getElementById('viewReviewForm');

            const hasOpenModal =
                (mpModal && !mpModal.classList.contains('hidden')) ||
                (bModal && !bModal.classList.contains('hidden'));
            const isNotMainScreen =
                clientView && clientView.classList.contains('hidden') &&
                (!reviewView || reviewView.classList.contains('hidden'));

            try {
                if (hasOpenModal || isNotMainScreen) {
                    if (typeof wa.BackButton.show === 'function') wa.BackButton.show();
                } else {
                    if (typeof wa.BackButton.hide === 'function') wa.BackButton.hide();
                }
            } catch (e) {}
        }

        function handleAppBackAction(fromNativeButton) {
            const mpModal = document.getElementById('masterProfileModal');
            if (mpModal && !mpModal.classList.contains('hidden')) {
                closeMasterProfileModal();
                if (!fromNativeButton) pushBackGuard();
                return;
            }

            const bModal = document.getElementById('bookingModal');
            if (bModal && !bModal.classList.contains('hidden')) {
                closeBookingModal();
                if (!fromNativeButton) pushBackGuard();
                return;
            }

            const clientView = document.getElementById('viewClient');
            const reviewView = document.getElementById('viewReviewForm');
            const isReviewOpen = reviewView && !reviewView.classList.contains('hidden');

            if (clientView && clientView.classList.contains('hidden') && !isReviewOpen) {
                navigateTo('client');
                if (!fromNativeButton) pushBackGuard();
                return;
            }

            const now = Date.now();
            if (now - lastBackPressTime < 2500) {
                const wa = getMaxWebApp();
                if (wa && typeof wa.close === 'function') {
                    wa.close();
                } else {
                    window.history.back();
                }
                return;
            }

            lastBackPressTime = now;
            if (!fromNativeButton) pushBackGuard();
            showToast('Выход из приложения', 'Нажмите «Назад» ещё раз или крестик ✕, чтобы свернуть');
        }

        function findScrollableParent(el) {
            let cur = el;
            while (cur && cur !== document.body && cur !== document.documentElement) {
                const style = window.getComputedStyle(cur);
                const overflowY = style.overflowY;
                if ((overflowY === 'auto' || overflowY === 'scroll') && cur.scrollHeight > cur.clientHeight) {
                    return cur;
                }
                cur = cur.parentElement;
            }
            return null;
        }

        function initMobileProtection() {
            const wa = getMaxWebApp();
            if (wa) {
                try { if (typeof wa.ready === 'function') wa.ready(); } catch (e) {}
                try { if (typeof wa.expand === 'function') wa.expand(); } catch (e) {}
                try { if (typeof wa.disableVerticalSwipes === 'function') wa.disableVerticalSwipes(); } catch (e) {}
                try { if (typeof wa.enableClosingConfirmation === 'function') wa.enableClosingConfirmation(); } catch (e) {}
                try {
                    if (wa.BackButton && typeof wa.BackButton.onClick === 'function') {
                        wa.BackButton.onClick(function () { handleAppBackAction(true); });
                    }
                } catch (e) {}
            }

            pushBackGuard();
            window.addEventListener('popstate', function () {
                handleAppBackAction(false);
            });

            document.addEventListener('touchstart', function (e) {
                if (e.touches && e.touches.length === 1) {
                    touchStartY = e.touches[0].clientY;
                    touchStartX = e.touches[0].clientX;
                }
            }, { passive: true });

            document.addEventListener('touchmove', function (e) {
                if (!e.touches || e.touches.length !== 1) return;
                const dy = e.touches[0].clientY - touchStartY;
                const dx = e.touches[0].clientX - touchStartX;

                // Не мешаем горизонтальному листанию дат и карточек мастеров
                if (Math.abs(dx) >= Math.abs(dy)) return;

                if (dy > 2) {
                    const scrollable = findScrollableParent(e.target);
                    const pageAtTop = (window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0) <= 0;

                    if (scrollable) {
                        if (scrollable.scrollTop <= 0 && (pageAtTop || scrollable.closest('#bookingModal, #masterProfileModal'))) {
                            e.preventDefault();
                        }
                    } else if (pageAtTop) {
                        e.preventDefault();
                    }
                }
            }, { passive: false });

            const observer = new MutationObserver(syncMaxBackButton);
            ['viewClient', 'bookingModal', 'masterProfileModal', 'viewReviewForm'].forEach(function (id) {
                const el = document.getElementById(id);
                if (el) observer.observe(el, { attributes: true, attributeFilter: ['class'] });
            });
            syncMaxBackButton();
        }

        initMobileProtection();
    
function buildFastSnapshot(currentSalonConfig,categoriesConfig,mastersData,photos=[], photoIndexes=new Map()){
 if(currentSalonConfig.is_active===false||!categoriesConfig.length)throw Error('Каталог не готов');
 const cats=categoriesConfig.filter(c=>c.enabled).map(({id,title,icon,enabled})=>({id,title,icon,enabled}));
 const ids=new Set(cats.map(c=>c.id)), masters=[], services=new Map();
 for(const m of mastersData){const name=String(m.name||'Мастер').slice(0,150);const seen=new Set();for(const s of m.services){if(!ids.has(s.category))continue;let title=String(s.title||'').trim().slice(0,200);if(!title||s.price==null||s.price===''||!Number.isFinite(Number(s.price))||Number(s.price)<0)continue;const price=Number(s.price),key=JSON.stringify([s.category,title.toLowerCase()]);if(!seen.has(s.category)){masters.push({name,category:s.category,photo:photoIndexes.get(m)??-1});seen.add(s.category);}const old=services.get(key);if(old){old.from=old.from||old.price!==price;old.price=Math.min(old.price,price);}else services.set(key,{title,category:s.category,price,from:false});}}
 const name=String(currentSalonConfig.name||currentSalonId),hours=String(currentSalonConfig.work_hours||'');const data={name,hours,categories:cats,masters,services:[...services.values()],photos};
 const p=sanitizeHex(currentSalonConfig.color_primary,'#db2777'),a=sanitizeHex(currentSalonConfig.color_grad_start,'#581c87'),b=sanitizeHex(currentSalonConfig.color_grad_end,'#be185d');
 return {schema_version:1,salon_id:currentSalonId,generated_at:new Date().toISOString(),...data,theme:{primary:p,grad_start:a,grad_end:b}};
}

async function miniPhoto(raw){
 let u;try{u=new URL(raw);}catch{return null;}
 if(u.origin!==new URL(SUPABASE_URL).origin||!u.pathname.startsWith('/storage/v1/object/public/avatars/')||u.search||u.hash)return null;
 const response=await fetch(u.href,{credentials:'omit',redirect:'error',signal:AbortSignal.timeout(7000)});
 if(!response.ok||!/^image\/(jpeg|png|webp|gif|avif)$/i.test(response.headers.get('content-type')||''))return null;
 const reader=response.body.getReader(),chunks=[];let total=0;try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>2_000_000){await reader.cancel();return null;}chunks.push(value);}}finally{reader.releaseLock();}
 const image=await createImageBitmap(new Blob(chunks,{type:response.headers.get('content-type')}));try{const canvas=document.createElement('canvas');canvas.width=80;canvas.height=80;const ctx=canvas.getContext('2d');const size=Math.min(image.width,image.height);ctx.drawImage(image,(image.width-size)/2,(image.height-size)/2,size,size,0,0,80,80);for(const q of [.65,.45,.25]){const result=canvas.toDataURL('image/webp',q);if(result.startsWith('data:image/webp;base64,')&&result.length<=6500)return result;}return null;}finally{image.close();}
}


let pilotPublishing=false,pilotPublishAgain=false;
async function pilotPublicRead(path,body){
 const r=await fetch(SUPABASE_URL+path,{method:body===undefined?'GET':'POST',headers:{apikey:SUPABASE_KEY,Authorization:'Bearer '+SUPABASE_KEY,'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body),credentials:'omit',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(20000)});
 if(!r.ok)throw Error('HTTP '+r.status);return r.json();
}
async function pilotPublish(){
 const msg=document.getElementById('pilotPublishStatus'),btn=document.getElementById('pilotPublishBtn');
 const salonId=currentSalonId;
 if(!msg||!btn)return;
 if(!/^[a-z0-9_-]{2,40}$/.test(salonId)||currentRole!=='admin'||!isCurrentUserSuperadmin||!sbClient){msg.textContent='Обновление доступно только администратору салона.';return;}
 if(pilotPublishing)return;pilotPublishing=true;btn.disabled=true;
 try{
  msg.textContent='Передаём задание серверу…';
  const {data,error}=await sbClient.auth.getSession(); const token=data?.session?.access_token;
  if(error||!token||currentSalonId!==salonId)throw Error('Войдите в кабинет администратора повторно');
  const response=await fetch(SUPABASE_URL+'/functions/v1/publish-showcase',{
   method:'POST',headers:{apikey:SUPABASE_KEY,Authorization:'Bearer '+token,'Content-Type':'application/json'},
   body:JSON.stringify({salon_id:salonId}),credentials:'omit',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(25000)});
  const result=await response.json().catch(()=>null);
  if(!response.ok||result?.ok!==true||result.queued!==true||result.salon_id!==salonId)throw Error('HTTP '+response.status);
  msg.textContent='Задание принято. Витрина обновится автоматически после обработки очереди.';
 }catch(e){msg.textContent='Не удалось поставить задание: '+(e.message||'ошибка');}
 finally{pilotPublishing=false;btn.disabled=false;}
}

window.pilotStartCore=async function(choice){const review=await pilotInitialize();if(review)return;if(currentSalonId!==window.pilotSalon){choice.category=null;choice.day=0;}if(currentSalonConfig.is_active!==false){if(choice.day>=0&&choice.day<calendarDays.length)selectedDateId=calendarDays[choice.day].id;if(choice.category&&categoriesConfig.some(c=>c.enabled&&c.id===choice.category))filterCategory(choice.category);else filterCategory(currentCategory);if(choice.auth)navigateTo('auth');}};

# خريطة الأزرار والوظائف

كل زر أو دالة في التطبيق لها ملف واحد واسم واحد. عدّل الملف ده بس، والباقي مايتأثرش.


## صفحة المتجر (العميل)

| الموديول | الملف | الدوال |
| --- | --- | --- |
| `shop/shared` | `src/js/shop/10-shared.js` | `clean`, `setItems`, `hbgSet`, `hbgNext`, `parseJson`, `load`, `pingOnce`, `onNative`, `http`, `swRlOk`, `swRn`, `swReload`, `verInfo`, `verFill`, `appMeta`, `appCur`, `updShow`, `apkUrl`, `getApk`, `swUpdSt`, `refresh`, `remote`, `setCat`, `fq`, `fqs`, `mapUrl`, `locShow`, `newSec`, `newOid`, `stTxt`, `myAdd`, `mineInfo`, `rateHtml`, `trkLib`, `trkG`, `trkMiniStop`, `trkMiniStart`, `rvStars`, `rateUi`, `rvOpen2`, `hcLoad`, `rcImg`, `shopFrom`, `socDraw`, `socFrom`, `audFrom`, `swGoAdmin`, `lkGet`, `loyFrom`, `xtGet`, `xtBox`, `noteFull`, `loyBox`, `annFrom`, `renderAnn`, `payFrom`, `qrLoad`, `rcQr`, `rcptShow`, `th`, `pmRender`, `payShow`, `payInv`, `keepRender`, `exitEdit`, `waNum`, `openUrl`, `waMe`, `unavShow`, `secRender`, `secOpen`, `srlShort`, `srlBuild`, `srlMark`, `prefOpen`, `mnuFill`, `tabs`, `srchMatch`, `tzInit`, `__h2r`, `__rgb2hsl`, `__hsl2rgb`, `__isRose`, `__parseC`, `__thSweep`, `__thCur`, `__thHook`, `thInit`, `csetOpen`, `phNorm`, `stepsHtml`, `list`, `renderCatList`, `upd`, `navPush`, `navDrop`, `navOpenPage`, `navTop`, `showNavTop`, `navReset`, `setSetup`, `gate`, `aerrc`, `cartRestore`, `autoUi`, `paybarUpd`, `trkShow`, `trkMiniQ`, `LANDI`, `page`, `emptyUi`, `main`, `PSL`, `pUnit`, `pDraw`, `galT`, `auMyB`, `auBusy`, `auRemoteBuild`, `auApply`, `lgnHide`, `lgnDone`, `lgnErr`, `lgnRender`, `fOk`, `fErr`, `fVal`, `nmOk`, `ordChk`, `lgnMsg`, `cartRoute`, `lgnGo`, `lgnPref`, `gateOk`, `replayWanted`, `roseBack`, `promoTxt`, `offStop`, `offIdx`, `offGo`, `offAuto`, `offHold`, `offResume`, `offHas`, `offFrom`, `offRender`, `moveStrip`, `rtLog`, `adOpen`, `profRow`, `profCard`, `avaGet`, `avaSync`, `avaInner`, `avaSave`, `myinfoOpen`, `fbkOpen`, `chpwOpen`, `accGet`, `accPut`, `acRender`, `adUse`, `xCart`, `ntRender`, `ntMsg`, `swMine`, `lgRender`, `enBuild`, `enNames`, `enTr`, `enMaps`, `enItem`, `enNode`, `enOn` |
| `shop/upd-bn` | `src/js/shop/features/upd-bn.js` | `updBn` |
| `shop/loc-del` | `src/js/shop/features/loc-del.js` | `locDel` |
| `shop/loc-add` | `src/js/shop/features/loc-add.js` | `locGet` |
| `shop/send-wa` | `src/js/shop/features/send-wa.js` |  |
| `shop/send-direct` | `src/js/shop/features/send-direct.js` |  |
| `shop/mine-open` | `src/js/shop/features/mine-open.js` |  |
| `shop/mine-again` | `src/js/shop/features/mine-again.js` | `mineAgain` |
| `shop/trk-map-open` | `src/js/shop/features/trk-map-open.js` | `trkMapOpen` |
| `shop/trk-close` | `src/js/shop/features/trk-close.js` | `trkClose` |
| `shop/rv-pick` | `src/js/shop/features/rv-pick.js` | `rvPick` |
| `shop/rate-edit` | `src/js/shop/features/rate-edit.js` | `rateEdit` |
| `shop/rv-open` | `src/js/shop/features/rv-open.js` |  |
| `shop/rv-send` | `src/js/shop/features/rv-send.js` |  |
| `shop/rate-star` | `src/js/shop/features/rate-star.js` | `rateStar` |
| `shop/rate-send` | `src/js/shop/features/rate-send.js` |  |
| `shop/rcpt-close` | `src/js/shop/features/rcpt-close.js` | `rcptClose` |
| `shop/usr-tap` | `src/js/shop/features/usr-tap.js` | `usrTap` |
| `shop/rcpt-trk` | `src/js/shop/features/rcpt-trk.js` | `rcptTrk` |
| `shop/rcpt-open` | `src/js/shop/features/rcpt-open.js` | `rcptOpen` |
| `shop/pm-set` | `src/js/shop/features/pm-set.js` | `pmSet` |
| `shop/copy-txt` | `src/js/shop/features/copy-txt.js` |  |
| `shop/pay-open` | `src/js/shop/features/pay-open.js` | `payOpen` |
| `shop/pm-tog` | `src/js/shop/features/pm-tog.js` | `pmTog` |
| `shop/pay-close` | `src/js/shop/features/pay-close.js` | `payClose` |
| `shop/pay-done` | `src/js/shop/features/pay-done.js` | `payDone` |
| `shop/mine-edit` | `src/js/shop/features/mine-edit.js` | `mineEdit` |
| `shop/cart-back` | `src/js/shop/features/cart-back.js` | `cartBack` |
| `shop/shop-now` | `src/js/shop/features/shop-now.js` |  |
| `shop/mine-del` | `src/js/shop/features/mine-del.js` |  |
| `shop/shop-wa` | `src/js/shop/features/shop-wa.js` | `shopWa` |
| `shop/sec-pick` | `src/js/shop/features/sec-pick.js` | `secPick` |
| `shop/sec-unav` | `src/js/shop/features/sec-unav.js` | `secUnav` |
| `shop/unav-tog` | `src/js/shop/features/unav-tog.js` | `unavTog` |
| `shop/mn-sec-tog` | `src/js/shop/features/mn-sec-tog.js` | `mnSecTog` |
| `shop/pref-mute` | `src/js/shop/features/pref-mute.js` | `prefMute` |
| `shop/help-open` | `src/js/shop/features/help-open.js` | `helpOpen` |
| `shop/stg-upd` | `src/js/shop/features/stg-upd.js` |  |
| `shop/sup-open` | `src/js/shop/features/sup-open.js` | `supOpen` |
| `shop/soc-open2` | `src/js/shop/features/soc-open2.js` | `socOpen2` |
| `shop/mnu` | `src/js/shop/features/mnu.js` | `mnu` |
| `shop/srch` | `src/js/shop/features/srch.js` | `srch` |
| `shop/srch-clr` | `src/js/shop/features/srch-clr.js` | `srchClr` |
| `shop/tz-set` | `src/js/shop/features/tz-set.js` | `tzSet` |
| `shop/th-set` | `src/js/shop/features/th-set.js` | `thSet` |
| `shop/shop-call` | `src/js/shop/features/shop-call.js` | `shopCall` |
| `shop/fav-clear` | `src/js/shop/features/fav-clear.js` | `favClear` |
| `shop/setg-open` | `src/js/shop/features/setg-open.js` | `setgOpen` |
| `shop/fav-tog` | `src/js/shop/features/fav-tog.js` | `favTog` |
| `shop/fav-open` | `src/js/shop/features/fav-open.js` | `favOpen` |
| `shop/cat-open` | `src/js/shop/features/cat-open.js` | `catOpen` |
| `shop/ch` | `src/js/shop/features/ch.js` | `ch` |
| `shop/clr` | `src/js/shop/features/clr.js` | `clr` |
| `shop/nav-home` | `src/js/shop/features/nav-home.js` | `navHome` |
| `shop/sw-toast` | `src/js/shop/features/sw-toast.js` | `swToast` |
| `shop/cart-keep` | `src/js/shop/features/cart-keep.js` | `cartKeep` |
| `shop/menu-upd` | `src/js/shop/features/menu-upd.js` |  |
| `shop/app-upd` | `src/js/shop/features/app-upd.js` |  |
| `shop/code-open` | `src/js/shop/features/code-open.js` | `codeOpen` |
| `shop/xt-mode` | `src/js/shop/features/xt-mode.js` | `xtMode` |
| `shop/pb-go` | `src/js/shop/features/pb-go.js` | `pbGo` |
| `shop/trk-back` | `src/js/shop/features/trk-back.js` |  |
| `shop/trk-open` | `src/js/shop/features/trk-open.js` | `trkOpen` |
| `shop/trk-pick` | `src/js/shop/features/trk-pick.js` | `trkPick` |
| `shop/trk-go` | `src/js/shop/features/trk-go.js` |  |
| `shop/show` | `src/js/shop/features/show.js` | `show` |
| `shop/p-open` | `src/js/shop/features/p-open.js` | `pOpen` |
| `shop/p-close` | `src/js/shop/features/p-close.js` | `pClose` |
| `shop/p-gal` | `src/js/shop/features/p-gal.js` | `pGal` |
| `shop/p-ch` | `src/js/shop/features/p-ch.js` | `pCh` |
| `shop/p-add` | `src/js/shop/features/p-add.js` | `pAdd` |
| `shop/gal` | `src/js/shop/features/gal.js` | `gal` |
| `shop/pw-eye` | `src/js/shop/features/pw-eye.js` | `pwEye` |
| `shop/lgn-show` | `src/js/shop/features/lgn-show.js` | `lgnShow` |
| `shop/lgn-out` | `src/js/shop/features/lgn-out.js` | `lgnOut` |
| `shop/lgn-phone` | `src/js/shop/features/lgn-phone.js` |  |
| `shop/lgn-new` | `src/js/shop/features/lgn-new.js` |  |
| `shop/lgn-login` | `src/js/shop/features/lgn-login.js` |  |
| `shop/lgn-must-chpw` | `src/js/shop/features/lgn-must-chpw.js` |  |
| `shop/priv-open` | `src/js/shop/features/priv-open.js` | `privOpen` |
| `shop/acct-open` | `src/js/shop/features/acct-open.js` |  |
| `shop/ava-pick` | `src/js/shop/features/ava-pick.js` | `avaPick` |
| `shop/myinfo-save` | `src/js/shop/features/myinfo-save.js` |  |
| `shop/fbk-send` | `src/js/shop/features/fbk-send.js` |  |
| `shop/chpw-save` | `src/js/shop/features/chpw-save.js` |  |
| `shop/prof-open` | `src/js/shop/features/prof-open.js` | `profOpen` |
| `shop/off-open` | `src/js/shop/features/off-open.js` | `offOpen` |
| `shop/code-chk` | `src/js/shop/features/code-chk.js` |  |
| `shop/ac-save` | `src/js/shop/features/ac-save.js` | `acSave` |
| `shop/ac-addr` | `src/js/shop/features/ac-addr.js` | `acAddr` |
| `shop/nt-offers` | `src/js/shop/features/nt-offers.js` | `ntOffers` |
| `shop/nt-status` | `src/js/shop/features/nt-status.js` | `ftk` |
| `shop/rc-share` | `src/js/shop/features/rc-share.js` | `qc`, `invImg`, `num`, `font`, `wrap`, `txt`, `para`, `row`, `kv`, `line`, `invShareImg` |
| `shop/rc-share-text` | `src/js/shop/features/rc-share-text.js` | `rcTextC`, `rcShareText` |
| `shop/rc-print` | `src/js/shop/features/rc-print.js` | `rcptHtml`, `payStat`, `payRcpt`, `promoBlk`, `rcPrint` |
| `shop/lang-set` | `src/js/shop/features/lang-set.js` | `langSet` |
| `shop/web-apk` | `src/js/shop/features/web-apk.js` | `webApk` |
| `90-state.js` | `src/js/shop/90-state.js` | `gmaps` |

## صفحة الأدمن (صاحب المحل)

| الموديول | الملف | الدوال |
| --- | --- | --- |
| `admin/shared` | `src/js/admin/10-shared.js` | `setItems`, `parseJson`, `load`, `swRlOk`, `swRn`, `swReload`, `verFill`, `onNative`, `http`, `ndFix`, `appMeta`, `updShow`, `autoUi`, `cxDraw`, `apkUrl`, `apkFill`, `swUpdSt`, `getApk`, `refresh`, `remote`, `setCat`, `fq`, `fqs`, `waNum`, `rcptHtml`, `rcWa`, `rcCopy`, `payFrom`, `payStat`, `payRcpt`, `rcptOpen`, `fbEsc`, `fbDraw`, `annDraw`, `socDraw2`, `settGet`, `beep`, `payTxt`, `trkUi`, `trkNatPoll`, `trkFix`, `trkErr`, `dlvPick`, `shopWa`, `__sessExp`, `__sessRestore`, `pickOpen`, `pinOpen`, `pinOpen2`, `_pinBind`, `offerBio`, `swGo`, `unavRender`, `unavTicked`, `thumbs`, `shrink`, `aShow`, `custMenuClose`, `dkGet`, `aLoginOk`, `cShow`, `cFocusPend`, `navPush`, `navDrop`, `navPage`, `cartRoute`, `dtStr`, `dtMs`, `offDraw`, `okBtn`, `codDraw`, `promoBlk`, `promoTxt`, `promoLoc`, `prmNm`, `prmMsg`, `prmDraw`, `prmEd`, `custMode`, `custReset`, `custMsg`, `custPh`, `custErr`, `custDone`, `adFill`, `admOffersList`, `adReset`, `adItem`, `unitRender` |
| `admin/cx-open` | `src/js/admin/features/cx-open.js` |  |
| `admin/cx-loy-save` | `src/js/admin/features/cx-loy-save.js` |  |
| `admin/cx-find` | `src/js/admin/features/cx-find.js` |  |
| `admin/cx-reset` | `src/js/admin/features/cx-reset.js` |  |
| `admin/cx-sub-add` | `src/js/admin/features/cx-sub-add.js` |  |
| `admin/cx-sub-del` | `src/js/admin/features/cx-sub-del.js` |  |
| `admin/adm-upd` | `src/js/admin/features/adm-upd.js` |  |
| `admin/adm-apk` | `src/js/admin/features/adm-apk.js` | `appCur` |
| `admin/aud-up` | `src/js/admin/features/aud-up.js` |  |
| `admin/aud-url` | `src/js/admin/features/aud-url.js` |  |
| `admin/aud-rst` | `src/js/admin/features/aud-rst.js` |  |
| `admin/ord-open` | `src/js/admin/features/ord-open.js` |  |
| `admin/rc-share-i` | `src/js/admin/features/rc-share-i.js` | `invImg`, `num`, `font`, `wrap`, `txt`, `para`, `row`, `kv`, `line`, `invShareImg`, `rcShareI` |
| `admin/rc-share-t` | `src/js/admin/features/rc-share-t.js` | `stTxt`, `rcText`, `rcShareT` |
| `admin/rc-print` | `src/js/admin/features/rc-print.js` | `rcPrint` |
| `admin/rcpt-close` | `src/js/admin/features/rcpt-close.js` | `rcptClose` |
| `admin/rcpt-go` | `src/js/admin/features/rcpt-go.js` | `rcptGo` |
| `admin/shop-open` | `src/js/admin/features/shop-open.js` | `shopFrom` |
| `admin/shop-save` | `src/js/admin/features/shop-save.js` | `shopFrom2` |
| `admin/fb-open` | `src/js/admin/features/fb-open.js` |  |
| `admin/fb-mark` | `src/js/admin/features/fb-mark.js` |  |
| `admin/fb-read-all` | `src/js/admin/features/fb-read-all.js` |  |
| `admin/fb-del` | `src/js/admin/features/fb-del.js` |  |
| `admin/ann-add` | `src/js/admin/features/ann-add.js` | `annAdd` |
| `admin/soc-add` | `src/js/admin/features/soc-add.js` | `socAdd` |
| `admin/soc-save` | `src/js/admin/features/soc-save.js` |  |
| `admin/ann-open` | `src/js/admin/features/ann-open.js` |  |
| `admin/ann-save` | `src/js/admin/features/ann-save.js` |  |
| `admin/proof-view` | `src/js/admin/features/proof-view.js` |  |
| `admin/sett-render` | `src/js/admin/features/sett-render.js` | `settRender` |
| `admin/sett-save` | `src/js/admin/features/sett-save.js` | `settSave` |
| `admin/pay-open` | `src/js/admin/features/pay-open.js` |  |
| `admin/pay-save` | `src/js/admin/features/pay-save.js` |  |
| `admin/ord-rej` | `src/js/admin/features/ord-rej.js` | `ordRej` |
| `admin/ord-pay` | `src/js/admin/features/ord-pay.js` |  |
| `admin/ord-fee` | `src/js/admin/features/ord-fee.js` |  |
| `admin/ord-pay-arm` | `src/js/admin/features/ord-pay-arm.js` | `ordPayArm` |
| `admin/ord-pay-part` | `src/js/admin/features/ord-pay-part.js` | `ordPayPart` |
| `admin/trk-toggle` | `src/js/admin/features/trk-toggle.js` |  |
| `admin/trk-stop` | `src/js/admin/features/trk-stop.js` |  |
| `admin/ord-ready` | `src/js/admin/features/ord-ready.js` |  |
| `admin/courier-pos` | `src/js/admin/features/courier-pos.js` |  |
| `admin/dlv-open` | `src/js/admin/features/dlv-open.js` |  |
| `admin/dlv-add` | `src/js/admin/features/dlv-add.js` |  |
| `admin/dlv-set` | `src/js/admin/features/dlv-set.js` |  |
| `admin/ord-out` | `src/js/admin/features/ord-out.js` |  |
| `admin/ord-prep` | `src/js/admin/features/ord-prep.js` |  |
| `admin/ord-done` | `src/js/admin/features/ord-done.js` |  |
| `admin/ord-del` | `src/js/admin/features/ord-del.js` |  |
| `admin/open-url` | `src/js/admin/features/open-url.js` | `openUrl` |
| `admin/ord-back` | `src/js/admin/features/ord-back.js` | `ordBack` |
| `admin/to-owner` | `src/js/admin/features/to-owner.js` |  |
| `admin/staff-out` | `src/js/admin/features/staff-out.js` |  |
| `admin/staff-switch` | `src/js/admin/features/staff-switch.js` | `staffSwitch` |
| `admin/bio-render` | `src/js/admin/features/bio-render.js` | `bioRender` |
| `admin/bio-enable` | `src/js/admin/features/bio-enable.js` | `bioCall` |
| `admin/bio-disable` | `src/js/admin/features/bio-disable.js` |  |
| `admin/bio-login` | `src/js/admin/features/bio-login.js` |  |
| `admin/fp-tap` | `src/js/admin/features/fp-tap.js` | `fpTap` |
| `admin/pin-switch` | `src/js/admin/features/pin-switch.js` | `pinSwitch` |
| `admin/admin-enter` | `src/js/admin/features/admin-enter.js` | `adminEnter` |
| `admin/acc-back` | `src/js/admin/features/acc-back.js` | `accBack` |
| `admin/pw-eye` | `src/js/admin/features/pw-eye.js` | `pwEye` |
| `admin/pin-show` | `src/js/admin/features/pin-show.js` | `pinShow` |
| `admin/pin-go` | `src/js/admin/features/pin-go.js` |  |
| `admin/pin-go2` | `src/js/admin/features/pin-go2.js` |  |
| `admin/lock-admin` | `src/js/admin/features/lock-admin.js` | `lockAdmin` |
| `admin/own-out-ask` | `src/js/admin/features/own-out-ask.js` | `ownOutAsk` |
| `admin/offer-go` | `src/js/admin/features/offer-go.js` |  |
| `admin/unav-open` | `src/js/admin/features/unav-open.js` | `unavOpen` |
| `admin/unav-all` | `src/js/admin/features/unav-all.js` | `unavAll` |
| `admin/unav-count` | `src/js/admin/features/unav-count.js` | `unavCount` |
| `admin/unav-save` | `src/js/admin/features/unav-save.js` |  |
| `admin/own-render` | `src/js/admin/features/own-render.js` | `unavItems`, `ownRender` |
| `admin/edit` | `src/js/admin/features/edit.js` | `edit` |
| `admin/rm-ph` | `src/js/admin/features/rm-ph.js` | `rmPh` |
| `admin/main-ph` | `src/js/admin/features/main-ph.js` | `mainPh` |
| `admin/save-item` | `src/js/admin/features/save-item.js` | `clean`, `numAr` |
| `admin/del-item` | `src/js/admin/features/del-item.js` |  |
| `admin/aerr` | `src/js/admin/features/aerr.js` | `aerr` |
| `admin/cust-menu` | `src/js/admin/features/cust-menu.js` | `custMenu` |
| `admin/cust-act` | `src/js/admin/features/cust-act.js` |  |
| `admin/stats-reset` | `src/js/admin/features/stats-reset.js` |  |
| `admin/cust-copy` | `src/js/admin/features/cust-copy.js` | `nmShow` |
| `admin/a-open` | `src/js/admin/features/a-open.js` | `aOpen` |
| `admin/setup-go` | `src/js/admin/features/setup-go.js` |  |
| `admin/setup-go2` | `src/js/admin/features/setup-go2.js` |  |
| `admin/a-dev` | `src/js/admin/features/a-dev.js` |  |
| `admin/a-login` | `src/js/admin/features/a-login.js` |  |
| `admin/a-redeem` | `src/js/admin/features/a-redeem.js` |  |
| `admin/a-verify` | `src/js/admin/features/a-verify.js` |  |
| `admin/a-resend` | `src/js/admin/features/a-resend.js` |  |
| `admin/a-forgot` | `src/js/admin/features/a-forgot.js` |  |
| `admin/a-recover` | `src/js/admin/features/a-recover.js` |  |
| `admin/me-back` | `src/js/admin/features/me-back.js` | `meBack` |
| `admin/a-ch-pw` | `src/js/admin/features/a-ch-pw.js` |  |
| `admin/a-ch-em` | `src/js/admin/features/a-ch-em.js` |  |
| `admin/a-ch-em-done` | `src/js/admin/features/a-ch-em-done.js` |  |
| `admin/c-add` | `src/js/admin/features/c-add.js` |  |
| `admin/c-act` | `src/js/admin/features/c-act.js` | `say` |
| `admin/c-inv` | `src/js/admin/features/c-inv.js` |  |
| `admin/c-edit` | `src/js/admin/features/c-edit.js` | `cEdit` |
| `admin/c-save-ed` | `src/js/admin/features/c-save-ed.js` |  |
| `admin/c-del` | `src/js/admin/features/c-del.js` |  |
| `admin/c-leg` | `src/js/admin/features/c-leg.js` |  |
| `admin/page` | `src/js/admin/features/page.js` | `page` |
| `admin/off-open-a` | `src/js/admin/features/off-open-a.js` |  |
| `admin/off-img` | `src/js/admin/features/off-img.js` |  |
| `admin/off-add` | `src/js/admin/features/off-add.js` | `offAdd` |
| `admin/off-save-btn` | `src/js/admin/features/off-save-btn.js` |  |
| `admin/off-push` | `src/js/admin/features/off-push.js` |  |
| `admin/cod-open-a` | `src/js/admin/features/cod-open-a.js` |  |
| `admin/cod-add` | `src/js/admin/features/cod-add.js` | `codAdd` |
| `admin/cod-save` | `src/js/admin/features/cod-save.js` |  |
| `admin/prm-open` | `src/js/admin/features/prm-open.js` |  |
| `admin/prm-tog` | `src/js/admin/features/prm-tog.js` | `prmTog` |
| `admin/prm-add` | `src/js/admin/features/prm-add.js` | `prmAdd` |
| `admin/prm-edit` | `src/js/admin/features/prm-edit.js` | `prmEdit` |
| `admin/prm-cancel` | `src/js/admin/features/prm-cancel.js` | `prmCancel` |
| `admin/prm-del` | `src/js/admin/features/prm-del.js` |  |
| `admin/prm-save` | `src/js/admin/features/prm-save.js` |  |
| `admin/cust-open` | `src/js/admin/features/cust-open.js` | `custOpen` |
| `admin/cust-toggle` | `src/js/admin/features/cust-toggle.js` | `custToggle` |
| `admin/cust-go` | `src/js/admin/features/cust-go.js` |  |
| `admin/ad-open-a` | `src/js/admin/features/ad-open-a.js` | `adOpenA` |
| `admin/adm-new-offer` | `src/js/admin/features/adm-new-offer.js` | `admNewOffer` |
| `admin/adm-edit-slide` | `src/js/admin/features/adm-edit-slide.js` | `admEditSlide` |
| `admin/not-open-a` | `src/js/admin/features/not-open-a.js` |  |
| `admin/ad-pick` | `src/js/admin/features/ad-pick.js` | `adPick` |
| `admin/ad-upd` | `src/js/admin/features/ad-upd.js` | `adUpd` |
| `admin/ad-img` | `src/js/admin/features/ad-img.js` |  |
| `admin/ad-use-item` | `src/js/admin/features/ad-use-item.js` | `adUseItem` |
| `admin/ad-save` | `src/js/admin/features/ad-save.js` |  |
| `admin/ad-move` | `src/js/admin/features/ad-move.js` |  |
| `admin/ad-new` | `src/js/admin/features/ad-new.js` |  |
| `admin/ad-edit` | `src/js/admin/features/ad-edit.js` | `adEdit` |
| `admin/ad-toggle` | `src/js/admin/features/ad-toggle.js` |  |
| `admin/ad-del` | `src/js/admin/features/ad-del.js` |  |
| `admin/ad-png` | `src/js/admin/features/ad-png.js` | `adFid`, `adWrap` |
| `admin/set-unit` | `src/js/admin/features/set-unit.js` | `setUnit` |
| `90-state.js` | `src/js/admin/90-state.js` | `T`, `shopHome`, `pick`, `vis`, `msg`, `getClip`, `fill`, `addBtn`, `scan`, `mine`, `busy`, `remote`, `apply`, `place`, `boot`, `reset` |

## السيرفر (Actions)

| الأكشن | الملف | الدالة |
| --- | --- | --- |
| `adlist` | `src/server/actions/adlist.js` | `act_adlist` |
| `adset` | `src/server/actions/adset.js` | `act_adset` |
| `annset` | `src/server/actions/annset.js` | `act_annset` |
| `annsset` | `src/server/actions/annsset.js` | `act_annsset` |
| `audclear` | `src/server/actions/audclear.js` | `act_audclear` |
| `audurl` | `src/server/actions/audurl.js` | `act_audurl` |
| `auth` | `src/server/actions/auth.js` | `act_auth` |
| `avaget` | `src/server/actions/avaget.js` | `act_avaget` |
| `avaset` | `src/server/actions/avaset.js` | `act_avaset` |
| `cinfo` | `src/server/actions/cinfo.js` | `act_cinfo` |
| `cntdevices` | `src/server/actions/cntdevices.js` | `act_cntdevices` |
| `cntex` | `src/server/actions/cntex.js` | `act_cntex` |
| `cntmarkbefore` | `src/server/actions/cntmarkbefore.js` | `act_cntmarkbefore` |
| `cntping` | `src/server/actions/cntping.js` | `act_cntping` |
| `cntreq` | `src/server/actions/cntreq.js` | `act_cntreq` |
| `cntstats` | `src/server/actions/cntstats.js` | `act_cntstats` |
| `codecheck` | `src/server/actions/codecheck.js` | `act_codecheck` |
| `codelist` | `src/server/actions/codelist.js` | `act_codelist` |
| `codeset` | `src/server/actions/codeset.js` | `act_codeset` |
| `courieradd` | `src/server/actions/courieradd.js` | `act_courieradd` |
| `courierdel` | `src/server/actions/courierdel.js` | `act_courierdel` |
| `courierlist` | `src/server/actions/courierlist.js` | `act_courierlist` |
| `couriers` | `src/server/actions/couriers.js` | `act_couriers` |
| `courierset` | `src/server/actions/courierset.js` | `act_courierset` |
| `custget` | `src/server/actions/custget.js` | `act_custget` |
| `custlist` | `src/server/actions/custlist.js` | `act_custlist` |
| `custprof` | `src/server/actions/custprof.js` | `act_custprof` |
| `cxget` | `src/server/actions/cxget.js` | `act_cxget` |
| `devlogin` | `src/server/actions/devlogin.js` | `act_devlogin` |
| `devset` | `src/server/actions/devset.js` | `act_devset` |
| `draftdrop` | `src/server/actions/draftdrop.js` | `act_draftdrop` |
| `draftinfo` | `src/server/actions/draftinfo.js` | `act_draftinfo` |
| `draftsave` | `src/server/actions/draftsave.js` | `act_draftsave` |
| `fbadd` | `src/server/actions/fbadd.js` | `act_fbadd` |
| `fblist` | `src/server/actions/fblist.js` | `act_fblist` |
| `fbset` | `src/server/actions/fbset.js` | `act_fbset` |
| `imgb64` | `src/server/actions/imgb64.js` | `act_imgb64` |
| `login` | `src/server/actions/login.js` | `act_login` |
| `login2` | `src/server/actions/login2.js` | `act_login2` |
| `logoget` | `src/server/actions/logoget.js` | `act_logoget` |
| `logoset` | `src/server/actions/logoset.js` | `act_logoset` |
| `logout` | `src/server/actions/logout.js` | `act_logout` |
| `loyfind` | `src/server/actions/loyfind.js` | `act_loyfind` |
| `loyreset` | `src/server/actions/loyreset.js` | `act_loyreset` |
| `loyset` | `src/server/actions/loyset.js` | `act_loyset` |
| `mgrlogin` | `src/server/actions/mgrlogin.js` | `act_mgrlogin` |
| `offerlist` | `src/server/actions/offerlist.js` | `act_offerlist` |
| `offerpush` | `src/server/actions/offerpush.js` | `act_offerpush` |
| `offerset` | `src/server/actions/offerset.js` | `act_offerset` |
| `ordbak` | `src/server/actions/ordbak.js` | `act_ordbak` |
| `order` | `src/server/actions/order.js` | `act_order` |
| `orderfee` | `src/server/actions/orderfee.js` | `act_orderfee` |
| `orderpay` | `src/server/actions/orderpay.js` | `act_orderpay` |
| `orders` | `src/server/actions/orders.js` | `act_orders` |
| `ordrate` | `src/server/actions/ordrate.js` | `act_ordrate` |
| `pair` | `src/server/actions/pair.js` | `act_pair` |
| `ping` | `src/server/actions/ping.js` | `act_ping` |
| `promolist` | `src/server/actions/promolist.js` | `act_promolist` |
| `promoset` | `src/server/actions/promoset.js` | `act_promoset` |
| `publish` | `src/server/actions/publish.js` | `act_publish` |
| `publishundo` | `src/server/actions/publishundo.js` | `act_publishundo` |
| `pubset` | `src/server/actions/pubset.js` | `act_pubset` |
| `pushreg` | `src/server/actions/pushreg.js` | `act_pushreg` |
| `pushtest` | `src/server/actions/pushtest.js` | `act_pushtest` |
| `pushunreg` | `src/server/actions/pushunreg.js` | `act_pushunreg` |
| `pvlink` | `src/server/actions/pvlink.js` | `act_pvlink` |
| `rate` | `src/server/actions/rate.js` | `act_rate` |
| `rdall` | `src/server/actions/rdall.js` | `act_rdall` |
| `rdlogin` | `src/server/actions/rdlogin.js` | `act_rdlogin` |
| `rdlookup` | `src/server/actions/rdlookup.js` | `act_rdlookup` |
| `rdtake` | `src/server/actions/rdtake.js` | `act_rdtake` |
| `rview` | `src/server/actions/rview.js` | `act_rview` |
| `save` | `src/server/actions/save.js` | `act_save` |
| `setpay` | `src/server/actions/setpay.js` | `act_setpay` |
| `setshop` | `src/server/actions/setshop.js` | `act_setshop` |
| `shopsetup` | `src/server/actions/shopsetup.js` | `act_shopsetup` |
| `shopsetup2` | `src/server/actions/shopsetup2.js` | `act_shopsetup2` |
| `socialset` | `src/server/actions/socialset.js` | `act_socialset` |
| `stafflogin` | `src/server/actions/stafflogin.js` | `act_stafflogin` |
| `stats` | `src/server/actions/stats.js` | `act_stats` |
| `statsreset` | `src/server/actions/statsreset.js` | `act_statsreset` |
| `subadd` | `src/server/actions/subadd.js` | `act_subadd` |
| `subdel` | `src/server/actions/subdel.js` | `act_subdel` |
| `tgchat` | `src/server/actions/tgchat.js` | `act_tgchat` |
| `tgset` | `src/server/actions/tgset.js` | `act_tgset` |
| `tgtest` | `src/server/actions/tgtest.js` | `act_tgtest` |
| `trk` | `src/server/actions/trk.js` | `act_trk` |
| `trkget` | `src/server/actions/trkget.js` | `act_trkget` |
| `trkview` | `src/server/actions/trkview.js` | `act_trkview` |
| `upload` | `src/server/actions/upload.js` | `act_upload` |

; Older players already pass /S --updated. Check the target here, before NSIS
; removes the previous version, so these players can upgrade without a new helper.
; OPEN_EXISTING probes permissions only. No ACL changes or temporary files.
!macro discProbeAccess target rights flags
  ClearErrors
  System::Call 'kernel32::CreateFileW(w "${target}", i ${rights}, i 7, p 0, i 3, i ${flags}, p 0) p.r0 ?e'
  Pop $1
  ${If} $0 == -1
    ${If} $1 == 5
      StrCpy $discNeedsAdmin "1"
    ${EndIf}
  ${Else}
    System::Call 'kernel32::CloseHandle(p r0)'
  ${EndIf}
!macroend

; The interactive installer can select a protected folder after .onInit.
; Request consent on Setup itself, never on the player or the portable app.
!macro customHeader
  !ifdef BUILD_UNINSTALLER
    !insertmacro discCacheFunctions
  !else
    RequestExecutionLevel admin
  !endif
!macroend

!macro customInit
  Var /GLOBAL discUpgradeDir
  Var /GLOBAL discNeedsAdmin
  ${If} ${Silent}
  ${AndIf} ${isUpdated}
    ; UAC can prompt for another account. Never install into its profile or
    ; switch a current-user upgrade to a machine-wide installation.
    ${If} ${UAC_IsInnerInstance}
      !insertmacro UAC_AsUser_GetGlobal $R0 $discUpgradeDir
      ${If} $R0 != ""
        !insertmacro UAC_AsUser_GetGlobal $R1 $PROFILE
        ${If} $PROFILE != $R1
        ${OrIf} $INSTDIR != $R0
        ${OrIf} $installMode != "CurrentUser"
        ${OrIf} $hasPerMachineInstallation == "1"
          SetErrorLevel 5
          Quit
        ${EndIf}
      ${EndIf}
    ${EndIf}

    ; Leave all-users installations to electron-builder's own elevation flow.
    ${If} $installMode == "CurrentUser"
    ${AndIf} $hasPerMachineInstallation != "1"
    ${AndIf} $hasPerUserInstallation == "1"
    ${AndIf} $perUserInstallationFolder == $INSTDIR
    ${AndIf} ${FileExists} "$INSTDIR\${APP_EXECUTABLE_FILENAME}"
      StrCpy $discNeedsAdmin "0"
      ; FILE_ADD_FILE | FILE_ADD_SUBDIRECTORY, FILE_FLAG_BACKUP_SEMANTICS
      !insertmacro discProbeAccess "$INSTDIR" 0x6 0x02000000
      ; DELETE | FILE_WRITE_DATA for existing files with different inherited ACLs
      !insertmacro discProbeAccess "$INSTDIR\${APP_EXECUTABLE_FILENAME}" 0x10002 0
      ${If} $discNeedsAdmin == "1"
        ${If} ${UAC_IsAdmin}
        ${OrIf} ${UAC_IsInnerInstance}
          SetErrorLevel 5
          Quit
        ${EndIf}
        StrCpy $discUpgradeDir "$INSTDIR"
        !insertmacro UAC_RunElevated
        ; $0 is the Windows error (including 1223 on cancellation). Only the
        ; elevated process may continue. Its status is returned to DiscUpdate.
        ${If} $0 != 0
          SetErrorLevel $0
        ${ElseIf} $1 == 1
          SetErrorLevel $2
        ${Else}
          SetErrorLevel 5
        ${EndIf}
        Quit
      ${EndIf}
    ${EndIf}
  ${EndIf}
!macroend

; The standard assisted uninstaller only elevates all-users installations.
; A current-user install may also live in a protected directory.
!macro discUnFailure code reason
  IfSilent +2
  MessageBox MB_OK|MB_ICONSTOP "${reason}"
  SetErrorLevel ${code}
  Quit
!macroend

!macro customUnInit
  Var /GLOBAL discNeedsAdmin
  Var /GLOBAL discUnDir
  SetOutPath "$TEMP"
  ; Keep the original user and installation scope across a UAC prompt. The
  ; assisted install-mode page normally switches an elevated child to "all".
  ${If} ${UAC_IsInnerInstance}
    !insertmacro UAC_AsUser_GetGlobal $R0 $discUnDir
    ${If} $R0 != ""
      !insertmacro UAC_AsUser_GetGlobal $R1 $PROFILE
      ${If} $PROFILE != $R1
      ${OrIf} $installMode != "CurrentUser"
      ${OrIf} $INSTDIR != $R0
      ${OrIf} $perUserInstallationFolder != $R0
        SetErrorLevel 5
        Quit
      ${EndIf}
      ; The wrapper already confirmed removal. Do not show the scope page.
      ${IfNot} ${Silent}
        Call un.checkAppRunning
        SetSilent silent
      ${EndIf}
    ${EndIf}
  ${EndIf}
  ${If} $installMode == "CurrentUser"
  ${AndIf} $perUserInstallationFolder != ""
  ${AndIf} $perUserInstallationFolder == $INSTDIR
  ${AndIf} $hasPerMachineInstallation != "1"
  ${AndIfNot} ${isUpdated}
    StrCpy $discNeedsAdmin "0"
    !insertmacro discProbeAccess "$INSTDIR" 0x6 0x02000000
    !insertmacro discProbeAccess "$INSTDIR\${APP_EXECUTABLE_FILENAME}" 0x10002 0
    !insertmacro discProbeAccess "$INSTDIR\${UNINSTALL_FILENAME}" 0x10002 0
    !insertmacro discProbeAccess "$INSTDIR\resources\app.asar" 0x10002 0
    ${If} $discNeedsAdmin == "1"
      ${If} ${UAC_IsAdmin}
      ${OrIf} ${UAC_IsInnerInstance}
        !insertmacro discUnFailure 5 "无法删除播放器。请检查安装目录权限。"
      ${EndIf}
      ${IfNot} ${Silent}
        MessageBox MB_YESNO|MB_DEFBUTTON2|MB_ICONQUESTION "确定卸载 DiscArchive Music 吗？$\r$\n$INSTDIR$\r$\n$\r$\n此目录需要管理员授权。将保留音乐文件与曲库配置。" IDYES +3
        SetErrorLevel 1223
        Quit
      ${EndIf}
      StrCpy $discUnDir "$INSTDIR"
      !insertmacro UAC_RunElevated
      ${If} $0 == 1223
        SetErrorLevel 1223
        Quit
      ${EndIf}
      ${If} $0 != 0
      ${OrIf} $1 != 1
      ${OrIf} $2 != 0
      ${OrIf} ${FileExists} "$INSTDIR\${APP_EXECUTABLE_FILENAME}"
      ${OrIf} ${FileExists} "$INSTDIR\${UNINSTALL_FILENAME}"
        !insertmacro discUnFailure 5 "卸载未完成。请退出播放器，用原账户授权并重试。"
      ${EndIf}
      IfSilent +2
      MessageBox MB_OK|MB_ICONINFORMATION "DiscArchive Music 已卸载。"
      SetErrorLevel 0
      Quit
    ${EndIf}
  ${EndIf}
!macroend

!macro discCheckFolder relative
  System::Call 'kernel32::GetFileAttributesW(w "$INSTDIR\${relative}") i.r0'
  ${If} $0 != -1
    IntOp $0 $0 & 0x400
    ${If} $0 != 0
      !insertmacro discUnFailure 5 "安装目录含有重定向链接。已停止卸载。"
    ${EndIf}
  ${EndIf}
!macroend

!macro discCheckFile relative
  StrCpy $R4 "$INSTDIR\${relative}"
  System::Call 'kernel32::GetFileAttributesW(w "$R4") i.r0'
  ${If} $0 != -1
    IntOp $0 $0 & 0x401
    ${If} $0 != 0
      Goto discUnFileFailed
    ${EndIf}
  ${EndIf}
  ; Ask for DELETE access without deleting anything. A sharing violation,
  ; read-only file or ACL denial must not consume the user's retry entry.
  System::Call 'kernel32::CreateFileW(w "$R4", i 0x10000, i 7, p 0, i 3, i 0x200000, p 0) p.r0 ?e'
  Pop $1
  ${If} $0 == -1
    ${If} $1 != 2
    ${AndIf} $1 != 3
      Goto discUnFileFailed
    ${EndIf}
  ${Else}
    System::Call 'kernel32::CloseHandle(p r0)'
  ${EndIf}
!macroend

!macro discRemoveFile relative
  StrCpy $R4 "$INSTDIR\${relative}"
  ClearErrors
  Delete "$R4"
  IfErrors discUnFileFailed
  IfFileExists "$R4" discUnFileFailed
!macroend


; Only discard generated caches. Never recurse into the profile itself or
; follow a junction, and do not touch the library, preferences or tag backups.
!macro discCacheFunctions
  Function un.discClearCache
    Exch $R4
    Push $R0
    Push $R1
    Push $R2
    System::Call 'kernel32::GetFileAttributesW(w "$R4") i.r0'
    ${If} $0 != -1
      IntOp $R2 $0 & 0x400
      ${If} $R2 != 0
        !insertmacro discUnFailure 5 "缓存中存在重定向链接，已停止清理。"
      ${EndIf}
      IntOp $R2 $0 & 0x10
      ${If} $R2 != 0
        FindFirst $R0 $R1 "$R4\*"
        ${While} $R1 != ""
          ${If} $R1 != "."
          ${AndIf} $R1 != ".."
            Push "$R4\$R1"
            Call un.discClearCache
          ${EndIf}
          FindNext $R0 $R1
        ${EndWhile}
        FindClose $R0
        RMDir "$R4"
      ${Else}
        Delete "$R4"
      ${EndIf}
      System::Call 'kernel32::GetFileAttributesW(w "$R4") i.r0'
      ${If} $0 != -1
        !insertmacro discUnFailure 32 "缓存仍在使用，请退出播放器（包括托盘和免安装版）后重试。"
      ${EndIf}
    ${EndIf}
    Pop $R2
    Pop $R1
    Pop $R0
    Pop $R4
  FunctionEnd
!macroend

!macro discClearPlayerCaches
  SetShellVarContext current
  ; The test harness substitutes two private directories at compile time.
  !ifndef DISC_CACHE_PROFILE
    !define DISC_CACHE_PROFILE "$APPDATA\${PRODUCT_FILENAME}"
    !define DISC_CACHE_INSTALLER "$LOCALAPPDATA\${APP_INSTALLER_STORE_FILE}"
  !endif
  System::Call 'kernel32::GetFileAttributesW(w "${DISC_CACHE_PROFILE}") i.r0'
  IntOp $0 $0 & 0x400
  ${If} $0 == 0
    Push "${DISC_CACHE_PROFILE}\Cache"
    Call un.discClearCache
    Push "${DISC_CACHE_PROFILE}\Code Cache"
    Call un.discClearCache
    Push "${DISC_CACHE_PROFILE}\GPUCache"
    Call un.discClearCache
    Push "${DISC_CACHE_PROFILE}\GrShaderCache"
    Call un.discClearCache
    Push "${DISC_CACHE_PROFILE}\DawnGraphiteCache"
    Call un.discClearCache
    Push "${DISC_CACHE_PROFILE}\DawnWebGPUCache"
    Call un.discClearCache
    Push "${DISC_CACHE_PROFILE}\ShaderCache"
    Call un.discClearCache
  ${EndIf}
  ${GetParent} "${DISC_CACHE_INSTALLER}" $R4
  System::Call 'kernel32::GetFileAttributesW(w "$R4") i.r0'
  IntOp $0 $0 & 0x400
  ${If} $0 == 0
    ClearErrors
    Delete "${DISC_CACHE_INSTALLER}"
    ${If} ${Errors}
      !insertmacro discUnFailure 32 "安装包缓存仍在使用，请退出安装程序后重试。"
    ${EndIf}
    RMDir "$R4"
  ${EndIf}
  ${If} $installMode == "all"
    SetShellVarContext all
  ${EndIf}
  ClearErrors
!macroend

!macro customRemoveFiles
  SetOutPath "$TEMP"
  ReadRegStr $R3 SHCTX "${INSTALL_REGISTRY_KEY}" "InstallLocation"
  ${If} $INSTDIR == ""
  ${OrIf} $R3 != $INSTDIR
    !insertmacro discUnFailure 5 "无法确认播放器安装目录，已停止卸载。"
  ${EndIf}
  !insertmacro discCheckFolder "."
  ${IfNot} ${isUpdated}
    !insertmacro discClearPlayerCaches
  ${EndIf}
  ; With no program or uninstaller left, only clear the stale registration.
  ${IfNot} ${FileExists} "$INSTDIR\${UNINSTALL_FILENAME}"
  ${AndIfNot} ${FileExists} "$INSTDIR\${APP_EXECUTABLE_FILENAME}"
  ${AndIfNot} ${FileExists} "$INSTDIR\resources\app.asar"
    Goto discUnFilesDone
  ${EndIf}
  ${If} ${isUpdated}
    ; Preserve electron-builder's transactional replacement on upgrades.
    CreateDirectory "$PLUGINSDIR\old-install"
    Push ""
    Call un.atomicRMDir
    Pop $R0
    ${If} $R0 != 0
      StrCpy $R4 $R0
      Push ""
      Call un.restoreFiles
      Pop $R0
      Goto discUnFileFailed
    ${EndIf}
    RMDir "$INSTDIR"
  ${Else}
    !tempfile DISC_INVENTORY
    !system 'node "${PROJECT_DIR}\tools\uninstall-files.cjs" "${UNINSTALLER_OUT_FILE}" "${DISC_INVENTORY}"' = 0
    !include "${DISC_INVENTORY}"
    !delfile "${DISC_INVENTORY}"
    !undef DISC_INVENTORY
  ${EndIf}
  Goto discUnFilesDone
  discUnFileFailed:
    !insertmacro discUnFailure 32 "无法移除 $R4。请关闭占用文件的程序，检查权限后重试。"
  discUnFilesDone:
  ClearErrors
!macroend

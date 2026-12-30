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

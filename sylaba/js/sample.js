// Ejemplo con las notas reales de lectura de Meditaciones (21 de diciembre de 2026).
// Se carga solo si la persona pulsa "Probar con un ejemplo".
// La portada es una ilustración de ejemplo en blancos, grises y negro, no la de una edición real.

export const SAMPLE_COVER = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAcFBQYFBAcGBgYIBwcICxILCwoKCxYPEA0SGhYbGhkWGRgcICgiHB4mHhgZIzAkJiorLS4tGyIyNTEsNSgsLSz/2wBDAQcICAsJCxULCxUsHRkdLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCz/wAARCAIcAWgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD2WO+dR1yKtx3iMOeDWYgyPu0jBlbgGoGbSurjKnNOrJildepxVkXfGC1AF2iq6XAJxnNWAcigAooooAKKKKAGlAevNNMQPTipKKAIxFineWKdRQAAYooooAMUUUUANbJHAqEhx0zViigCt++PY0GF26nFWaKAK/lMBwaaxkBxmrVNKgmgCIb8c4qRdpHbNLsFKAKAEwO2aQhs8U+igAHSiiigApCwHWo2WQng4qPy5ieTQA6Tb2FRqFzyTSmFx3qNkbFAFlfLA4NI9wid81QbzR0JqNvMPU0AW5LgN2FUpZl96hljkP8AEagaJ/UmmBP9rdfu5pft7jrVEgg4NHJoA0l1NugOKeuojPLCsoAnsalW3kPO3igDTN6W+6aabmTP3qgjjYDBGKnSNR97+VAE0Vw/ck0U0Mg4AopAXFtVA6ChrUdjViigDOmgKjgVVIdT0rXki3DjrVN7ds4NAEEbt61aincYBqEW+OcGplVAPegCysmRzimtNg8YqAyKg5pnnrnpQBZ+0HuKesm8VU88f3TUkTsx+7QBa57ClpB0paACiiigAooooAKKKKACiigkDrQAUU3zF9RTTLjsKAJKM1CZ1PHIphlXP3qALNFVxJ6E1MjbhQA6kyPWjNBGaADcvqKTeBRsFLtFAAHBpab5amgLigB1MLqtKUB70hjXHSgBhkRuOKYYlIzUnkgHgUEEGgCpJAT0qP7I7dxWitO+goAzDphPJGaP7PVf4a1KKAM1bNQc7CalEaYxtxV2m7BnNAFdYl7ClaNAOQasYHpSEDHTNAFBjGrfdxRVl4d/8NFAFiiiigAooooAQqDUEqhferFQzxbxkdaAKEj4PIFMDAc4FSPA/f8AnUBiKnk0wJTMQpKoXIGcDqaoaf4pt7xLBxbXECagD5DSBcMQpbHDHBwD1q2TsQtyQBngEn8q5PQLK5isvDhgt7oXMP7u5S4jcJEm07iN4+Vs7QNvXntSA7S81qKwls45IZZDeTCBDHtwGKluckcYU9M1Jquqx6TbRzywyzLJMkIEW3O52CjqRxkisfxBDI15ohjhll8u/WRykbMFXy5Bk4HAyR+dP8WQzS6RbosM8uLy3dhCjOwVZFLH5RkYAPNAGtZapFe3dzaiKWG4tdvmRyAZAYEqcgkEHB79qSHVI5taudMWGUS20aSs527CGzjHOf4T2rO0SGaHXtTMcU32GRY3WW4UiRpMEMMt8xUDb16dBTYJGtvGuqTyQXPkyW1uiSLbuysQZCQCB2yPzoA2r67Ww0+e7dHdII2kZUxuIAycZIFNt7+GfTY75swxPGJf3hAKqRnnBI6VT1OWS88IXcgt5kkntH2w7CZAWQ4UrjOeelU5bCXUvAn9noTDNNYiHDqVKtsxgg8jmgCdfE1v5EN1La3MNjOyrHcuFCnccKSM7lBJGCR35xWhdXwtvKCwyztK+wLHjI4JyckADj9RXJ6pHc6r4RGkRW06Xs0ccLo8TBYiCNzFsbcDBwQee1dJkovzEnA9KAIbPxDHfcx2V2iC4e2aRwmFdSQc4YnGRjOO4pL/AFZbTUbWzME80t0HKeXtx8oBOcsPWs7wsHS1vRJFNEWvriQCSNkyrSEgjI6EUutxF/EujSGC6aGJZ/MeFJPlyoAyU6ZxQBq2lx9pWQmGWBo3KFZMZ6A54JGMEVSXXUmWaS1s7m6t4GZGmjC4JXhtoJBbByOB24zVrS8vYiJI5o47fEKNMpVpAqgbsEA9c/lmsLQvN0LQl0y7trp7q0LqqxwswnG4lWVgMcgjqRjvigDoIpVnt45o87ZFDAEc4IzVTTtVh1J7pYQwa1naCQMMHcMc/Q54qW5eaDRftIhl+0PGMRpGzkORwCAM4B61j2mnXGi+KIVUTz219bCN3WFsRvHgIWIGBlSRk+goA6iOTgcCq13rSW99HYxW8l1duhl8qPA2pnG5iSABnj1NWo7fB5NYrwvpPjG51CaGWSzvbaOMSxoX8p0LcEAEgENnPTIoA2NPvxfrNm3mt3gk8t0lAznaG4wSCMMOaZp2qx6lJdpHDLH9knNu5k28sACcYJ45HXFO068a9+0N9nlgjjl2RmVChkXap3AHnGSR+FYmk3b6cNdd7O8Z3vpJYkFvJ+9GxAMHbjkgjNIDpicKT6etY+g6q2raSt6JRIJHcYEewphiNpGTyMdc81Z1l2Nl9mRZS10wh3RxM+xT94nA44zye+KzNHhuNL8T6lZOk0ltd7buOYQkRiQja65xgH5Vbr3NMC9PrCwXr2kdtPdTRRiaRYtuUQkgHkjJO08D0+mbdxfx22kyagY5HijiMxVQN20DPcgZx71g+ILFbu/nuYI7201S1iH2W7t42YScE7GABUjd1B9a09UFzL4Ru1liLXUlmytHEpbLlCMADk80AXIL2O40yO+OYYnjEv7zAKrjPOCR0rPi8QiW0ivF0+8NnMV8ubavzBjgNt3bgpyOSOnPFMfT5tR8BHTl3Qzz2HkgSKVKsUxgg8jmmWWsvDo9pB/Z92L1Fjie38hvkPCsd2NpUcnIPNAG67KiMzHCqMk+lUtJ1O21jS4b+33iOYHCuMMpBIII7EEEUmsMXtks1WXN2wiLJEzhV6sWwOMgEc9yKzdCin0zxBqmnyRzPbzOLuGbySE3N/rFzjAORnH+1QB0Q6UUUUAFFFFADHLAcCofMfPQ1ZpNoz0oAgVpM9DUysSORTsUEZFADPMGcUVFKCD1ooAsUVWS4J96kE2e1AEtFIM45paACoZHdOvSpqZJGHFAFB7gFunNQuWbtVqSDBpnlEjrQBVWN+2anjjcHrUojYcU4RvnOOKAJo42wDmpgoFRLJtGCKeJAaAH0U0uAOtQvdbewNAFg0m1T2qk98cfdpi3b54GaANDaMcUxo1PXmqrTykd6iLyn1oAsHYrYAxT1ZTxk1TCyMe9WYoHGCTQBZUDsc06kVcCloAKKKKACkOe1LRQBAwkY0oRl5OamoIzQBGrHvmn5FIEAp2KAE5ppfb1p9IQD1FADRIp6Zp/WkwB2FLQAmKTZmnUUAAooooAKKKKACik3Ad6CQR1oAaZVU4zTWlVuhoMIPQ0wxFR2oAGBIoqNpWUYFFADVyenT2qRYieQKkhiVBU1ADEUjrT6KKACiimMpPQ0AOIB6ijaPQUigjrTqAGlRRnjinUUARndjpTQg7mpWYKMmq00gPTigAk2j1NQuUPao3BxnfUHmc+tAE+xPepYYlHWoEOe+KkMhXoaALPydKUBc8gCqoct609I2J4JNAF1UUcgU6q6qyjnNJzmgCzRUatxg1JQAUUUUAFFFFABRRRQAUUUUAFFGcUm9fWgBaKTI9aTePWgB1FGQaKACiiigApjAsMCn0UAQeUxPNSBGA6in0UAMCHuaRlGMc1JQeKAKjxY5FFTNIo7ZooAkyT0oGe9LRQAUUUUAFFFFABRRRQAUUUUARzKCvvWbPuQ+ta1QTQB+woAyS7MOlR7XzwBWl9hBPXFI1mF/iyKYGd+9z1FTIHHXmp/IUGl2ovY0gETdjrirUUhzjioVKdj+dPUc0AWx8w5xS49KbGy4wDzT6AGbST6U4DFLSEZ70AG7nGKWk20tABRRRQAUUUUAFFFFAAQD1qNyoHA/IVJRQBTMxU/dNNMrH+E1dKg9QKY0SnpwaAII5W7gip1II680zay9VzTd+DyuKAJ8H1pwz3qDzjngcVKr7h0oAdRRRQAUhOKWigCvJOQcAVXMjMeGNXyAeoqMwqTkDFAFPEnrRV9UAFFACsOOuKru7KeCTVgjIpnlLmgBkcrH+Gpgc9qQLgcUoGKAFoprNjtQGz2oAdRRRQAUjMFHJpaayBuooAjNyg9aPtCmmSW/GQKpSlo+1AF9nUjPH51CXJP3qypLpweuKat0x4GaANN5FHVqqySK3R6gyWPINDRsR0pgO87afWpVuiOKrpCxNTLbnPWgCaO8Ibmrkd1n+IVUWEdCKljijU9aQFxZRjmniQN0zUccaEcVKAB0oAWiiigAooooAKKKKACiiigAooooAKKKKACkKgjkZpaKAGeUgOcU+mu4UVF9ox1GaAJ6Kg+0j+6aeswbsRQBJRSAg0tABRRRQAUUUUAQLcZpwkBrLH2tDyI5R+Kn+tPFw4+/bzL9F3D9KANPcCOtJ5gA681nLewE485VPox2n9asRhZj8sin6HNAFkSgnBFPXHUUyOELyTk1JQAUUUhZV6sB9TQAtFRG5gXrPGPqwphv7QHH2iMn/ZOf5UASyBtvy1QlikbOas/boj9xZX/wB2Jv8ACmPO7/dtJz9Qo/maAM2WFQDu5qAAA/KK0ZfP/wCfI/8AAnFVHW4PS3jX6yH/AAoAarMOSaV5cdqaFuR/yyiP0c/4U7bcd7ZD/wBtP/rUwHRyE9VFTLIg61B+9Uc2rf8AAWB/wpBKo5eOVPcxnH6UAWGmjponBOBSJ5E3CSIzegPP5U82xTnFAFyCbC9KsiVT3xWThx0ak86ROCaQGx5if3hRvX+8KxxKx71Isv8AtUAahdccGozcBTgiqgl2j7wxSPMpXqKALouYz3xQbiMfxCsaSXGecVWeZvU0AdD9qh/vVFJdp2Nc/wCc3Y0hlc9WNAG2L4bvvVYS8jI5Nc2CxPBqeMSngGgDfN3GOhqNr5RWdHHJjrTjHIRjFAFz+0M9Kia/bPWqphY8Z5pBayZ6UATPds3VqZ5+eppBav6VMlr6qTTAEkGMgmrELkn1qSO1UD7oH1qdY1XoBSAFB60/FFFABRRRQAUUUUAM8tR0UU0kngLxUtBoAqSQ7uo/OofsUJPzRIT7qDWhik2DNAFVLKADiJfwGKf9htzyUP8A30f8asYApaAK39n2veEH65NOFjaL0tov++BU9FAEYt4V6RIPoop4AHQAfSlooAKKQsB1NN81D3oAcQD1qNrdGNP3r/eFHmL60AMFtGO1KYE9KXzF9acDntQBEYgO2aZ5RzwoqyTio2kx0oAhaCGTiWJX+ozUbWuwfuJZI/8AZY7l/I1ZEhJxtpTvI4oAzzLLH/rrbeP78fP6df50haCdcxspx19qutA55zVebTkmbcwIcdHU4I/GgCt5T54xinCF8VKiy23DoZ0H8SjDD6jv+FWoZIZk3xkMP5UAUDE+OlM+zk9a03xjjFVXDA9qAKjWRI4wageyc1f8w9MU0kk9DQBmm0kFH2WTsK1F3dwKeCSPuimBmR2j7ucitGCyPUk1YjiY8kVaUYHSkBCtsoFOFunfmpaKAITbJ24pfJXHWpCM0ZAoAYIFHrTwoHQUtFABRRTd6jvQA6ikznpijp3oAWiiigAooooAQDA5OaWiigAoooyBQAUU0uo7ik81fWgB9FM81c96R2+XgjFADiwAqCWfHSmluetQMRkk5oAimnbOeTUH2rnoRUruh46VA0YJyCaYE8dzz941bSZX61mrH9amiUrzg4oA1UjRhkCvKPH2p6tD4omtjdTxW6KpiRHKqQQOeOvOefavT4p2XjtWT4r8NQ+JdPG3bHexAmKQ9D/sn2P6UgPMtO8Z67ppAS+eeMH/AFc/zg/ieR+Br0Xw14207XWW3lBtLw9I3OVc/wCyf6dfrXk19YXWm3j2t5C0MydVb+Y9R71XBIIIOCO9AH0WFA7UtcH4B8YvqBGk6jIXuQMwyseZAP4T7j17/wA+8oAKKKKAEKiqN1bZkMkbmOX+8vf6+tXSwA6ioi6k84oAymvJkYJcDaegcfdb/CpA7nqDWj5UUilWQMD1B5BqnLEbPmIGSH+51Zfp6j2oAh5J61ga94ystFZoIx9qux/yzU8If9o/0/lWZ418XfZh/Z2my4mYZllXgoD/AAj0P8v5ed5JOTyaYG3qHi7WtRYh7x4Yz/BD8gH5cn8TWr4B1HVJvFENsLiaa3dWMqOxZQADzz05xzXMWFhdaleJa2cLTTOeFX+Z9B717N4S8LQ+G9PO4rJezAGaQdB/sj2H60gN9RgUZxS0hGaAELCmMWAyKfgjpSjPpQBTeSYnjpSrJJ9Kt4B7UmxfQUAQB5QfWnGRyMdKk8sU14zjg0AVZZWB5JquZGP8Rqy64+8M1Cy7ui4oAEuWXjmntdEioTuWm7yf4aYFyKc+tWFnB61mZxTtzHvikBp+cmOtFZwRz1Y4ooA1KY0qr1qGSZjwOKhYM/U0ATSXCkcNVc3WDgc0fZcnO6nLbgHtmgBBOWHK04Ox6CpVt/UCpVgRegoAgUMe1SCJj16VMAB0FLQBCbde1RvbEdOatUUAZ5tGP8NRtblBylaZUE0FQRzzQBg6hObDTrm78rf5EbSbR3wM15hceOdeuJCy3awL2SONcD8wTXtL28ToVZAysMEEZBFea+JPhvNFI9zoo8yMnJtyfmX/AHSeo9uv1oAxbbx7rsDgyTRXAHaSMD/0HFdZo/xMsJdsepWz2r/89I/nT8uo/WvM7i3ntJ2huYZIZV6o6lSPwNR0Ae76hpOkeKdPRpljuY2GY5o2+Zfow/lXA6t8MNRtiz6bOl5H2Rvkf/A/mKyPBuv3mj65BDEzSW1zIsckPUHJxkD1Fe10AeReHPBmvpr9nPJaNaxwTLI8jsBwDkgDOTnpXrtFFABVeZWAzkmsu/8AGWhafObd9QSa4H/LC2Bnk/75QEj8azpPF99cjFj4V1ib3nWO3B/77YH8xQBsvKVOCSBTROueWrnZdY8RvyfCcmPT7fFn/P41Rl8R3sDf6Z4b1WE+sIScD/vhif0oA7UTqP4qRpVb+I1yth4p0m9mEC3yRzn/AJYzgxP/AN8sAT+FdAiMRnNMDzPX/CWstrl1PFbtcpNKzq6EHIJzyOoqbSfAV3czAajcJZgcmMfM5Ht2/U16UsQPBNOexinXa5zjoe4oAp6dZaT4Y09zAsdvGBmSaQ/M31J/lWDqfxQtIMx6dbvct/z0k+RPy6n9K4rxRq93qGrTQSu/2e2kaOOM8YwcZPqaxQARxSA6u5+I/iGdiY7iK2B7RxA/+hZplr8QPEVtMrveC4QHJjkjXB/EAH8jXO21rPdzLDbQyTSt0SNSxP4Cu+8MfDiZpo7zWsRxqQwthyW/3j0A9v5UAehadd/b9MtrvyzH58SybD1XIzirNIAAAAMAdqWgAooooAKKKKACmlF9BTqKAK0qJjoM1UZcH7taJjQ9qPLXHSgDMKZHAIoCNnrWn5SelRyQgL8tAFP5gvBopk4kH/1qKANLyVJ5pfKX0quJ5M808XQ7igB+zZz1pRt64qtLeYHAAqubvceG/KgDTDg+1OrNS49ealW6HY0AXaKrrOW74qUMD6GgB9FFFABSMwVSzEADkk9qWvHviBqmpT+IriyuHeO1hI8qIHCsMcN75oA9JufFug2jlJdUt9w6hDvx/wB85qCLxx4cmbC6pGD/ALSOv8xXiNFAHvf/ABJfEEOP9D1BB/uybf8ACsyf4feHJmLCyaIn/nnKwH5ZrxqOWSGRZInaN1OQynBH417J4C1a91fw55l8WeSKUxLK3VwADk+p5xn2oAuaZ4R0TSLgT2lkomXpI7FyPpk8fhW1RWH4g16Wwkh03TIlutYvAfIhY/LGveWQjog/MngUASa54ktNEMUBSS7v7ji3soBullPrjso7seBWYfDuqeIwJPEl60Fq3/MLspCsePSSQYZz6gYFaWgeHIdGEtzNM17qlzzc3sg+eQ+g/uqOyjgVs0AVNP0rT9Jthb6fZQWkI/hiQKD9cdTVhkBHSn0UAVZYlx0qjJah61iinqKTyk9KAObvtCs9RgMN5aRXMR/hkQNj8+lZMXhzV9CBfw/ctNbr/wAw68csmPSOQ8p9DkV3QiUHOKfigDmdC1u31kyweXJa31vxPaTjbLF747qezDg1upD3xWfr/hyLWfKuYZmstUteba8jHzxn0P8AeU91PBpnh/Xpb+SbTdThW01izA8+FT8si9pYyeqH8weDQA3U/B+jatcGe6slMx6ujFCfrg8/jVSL4deHYxn7I7P2ZpWOPw6H8a6muY8fave6R4dEliTG8soiaUdUBBPHoeMZoAueZYeGINrpZW0J/iTbEx+o71C3jzw0uA2prk9hG5/kK8WklkmkaSV2kdjksxySfrTCAetAHutt4t0G8kCQ6pb7j0DnZn/vrFa6sGUMpBB5BHevnLb6Eiur8Bapq0HiCCytJDLbzE+ZE2SijH3vb60Aex0VW3Xo/wCWUDfSQj+lKJLs/wDLCIf9tT/8TQBYoquRdt0aGP8AAt/hSfZ7hvv3bAf7CAfzzQBZqJ7mCM4eZFPoWGaj+wQt/rDJL/vuSPy6VNHFHEMRxqg/2RigBguo2+4sj/RD/Omm5k/htJj+Kj+tWKKAKxu3A+a0nHuAD/I1B9tR32K2G/usCp/I1oUySKOZdsiK49GGaAKLrI5oqdoJIOYMOv8Azzc/yPb8aKAEZGx92q0gYdAa1Kil2gdAaAMaR2A5B/KojKB2q9MC3QVnywNuyaYD1f2qWPBP/wBeqqxOTxmrMdtJ1oAuRlR1q9E6EYFZixSZ5xVyFZAOgpAW6KRc45GDS0AGcVQ1TRdN1qIR39rHOF+6x4ZfoRyKvFQ3Wud1nxrouiSNDJM1xcL1ihG4g+56D+dAGRdfCzTpZC1tfXECn+FlD4/lVQfCZc86ycf9e/8A9lVW7+Kt6zH7Hp1vEv8A01Yuf0xVaL4o60r5kt7J17jYw/XdQB02nfDPR7Vg91JNesOzHYn5Dn9a66CCK1gSGCJIokGFRBgAfSsjwt4li8Tae86QmCWJtskZOQD2IPpW3QBQ1zV4NC0a41CcF1iX5Y1+9I54VB7kkD8ao+GdGnsYZtR1MrJrGoESXLjpGP4Yl/2VHHucnvVO7/4n3j+CyPzWehot1KOzXDgiMH/dXc31IrqCQKAFoqNplUZqtLd+1AF3IPQ0VmG8KjI4pF1F89qANSiqkd1u68GrCyqR1oAfRQCD0ooAKwfE+jT30MOo6YVj1jTyZLZz0kH8UTf7LDj2OD2reooAoaJq8Gu6Nb6hbgqsq/MjfejYcMh9wQR+FW57eG6geCeJJYnGGRxkEfSuatP+JD4+nsR8tnriNdxDstwgAkA/3l2t9Qa6gkDqQKAOO1H4Z6PdMXtZJrJj2U70/I8/rWS/wqVW41dsf9e//wBlXV+KPFEHhuwSYxG4llbbHGDgH1JPpXBy/FHWXfMdvZxr2Gxifz3UAblr8M9KicNdXVzOB/CMID/M/rXW6XpWm6PbmKwtkgU/eI5ZvqTya85g+KF9u/0uxgkHrESh/XNdJpXjXTdWdYo5jDO3SOYYJ+h6GgDsN6+oo3r61l/aHUfepn2lyeWoA1/MT+8KA6n+IViSTMOjCkju2HXmgDd3Ke9GQe9ZS3o7nFSreIeATQBoblB60vWs/wC0ZNDXRXo1AGhSEgdazPt0g4BBoFzK/FAF951UdaKqJHI/UUUAaFRSRljxUtFAFNrZzQLL1q5RQBAtsi9qk8sY4p9FAEZiB705V296dRQAUUVG+4nigDgfiR4lvLKePSbORoBJH5ksinBYEkBQew4Oa81r3TV/D1jrsarfwLIyfdcEqy/iKw0+GGiCQs0t4R/d8xcf+g5oA8mrY0XwxqmvSgWluRF3mkG1B+Pf6DNesWHgzQNOYPFp8buv8UpMn488Vo/2tpizC3F/aCXoI/OXd+WaAKnhvw/b+HNLFrCxkdjvlkIxvb+g9q16Kp6vObXRL6dThooJHB+ik0AYngMfatHu9Ybl9WvJrkE9dm7ZGPptUfnXTEAjFY3g2BbbwPokSjGLKEn6lAT+praoArXEbLE7JG0pUEhFIBb2GSB+ZrjrDxxpWpeK28OPaX1nqKllKziPbuAyRlXbnFd1XiHjrTZ7Ke58XWA23Wm6yySMP7u2MqT7Bsj/AIHQB641mB61y3inxnpPhG7tra9juZZrhSypAqkgZxk5YdTnH0NddpWpW2saLa6lAR5FzEsoyegIzg+46fhXiXj9P7T0mLxM4P8AxMtS8u1z/DbRqyp9Nx3N+IoA9gtJXntlklt5bRj1jlKlh9dpI/WrAmVRgNT5rbB71SlTb2NAFTxL4stvC+jNqNxHLKoYIEiGSWPTJ7D3rQtNcivrOG5gbdFOiyIfUEZFcR4ssT4ivE0PJEaQPcynPRiCkWfxLN/wCs74Y6s8/h2TTZ8i406QxFT1Ckkj9dw/CgD1JLwkVOs5YZ4rnVuHXirkLu46mgDP8dyGDSbTV04fSryK5LDrsLbHH02ufyrosE8muf8AFds0/grWUbkGzlI+oQkfqK19Ile60eynfJaWBHJ+qg0AUvEGg2+v6Y1rMSjqd0cgHKN/Ue1eSax4e1HQ5it3AfLz8sqco34/0Ne7+Rx94is6W70uaRrZtQtHc8GIyqSfbGaAPBaK9ouvAuh3f3rGOMnvESmPwHFUf+FXaKXDeddgf3RIuP8A0HNAGF4E126u5pNNuWaYIm+N25KgEAgn05rtwo/u1LpXhnTNEiZbKARl/vOSSzfiavm1XsaAM4QqeopkloxHyitI2+KbtI6mgDG+xvnvUyWr44OK0GkC1GJhntQBEkLgYzT/ALPIT6/hU6SZPSrcZBHAxQBQFox61KlofpV2igCq0cijg8UVZPIooAaJVPeng56VlRy888VbjkP9786ALVFMV89xTs0ALRRketFABRSFgO9MaUY4oAkoqm0rg5zQl03pQBaK1yvifx1aaEXtbULd3w4K5+SP/ePr7D9Ki8ceKptF01IbU7bq6yFb+4o6n68jH/1q8kLF2LMSWJySe9AGpq3iXVtacm8vHKHpEh2oPwH9azERpJFRFLMxwABkk+lSWtpcX1ylvawvNM5wqIMk16l4O8CjR5Fv9S2SXmP3cY5WL3z3b+VAHUaNbTWeh2VtcOXmihVXJOeQOeabrsZm8O6lEBkvayqB9UNX6RlDKVYZBGCKAMnwnIJvBeiyA53WMJ/8hiteuZ+H7FPCMVg5zLps0tlJ9Y3IH/ju0/jXTUAFcnY6XBrWl+KdNuf9VdX80ZP93MaYI9wcH8K6mYStA4hdElKnYzqWUHsSARke2RWLoOi6ppV3ePdana3cV3M1w6R2bRMHIA4Jkbj5emPxoA8q8Ja5fW3hzUPALs0eqPd/Y4SP+Wcbk+cR7KFc5/2hWx8Y4oLTwtoVnbIEht7lY0UdlCEAV2kXgyyt/Hd34nXBmuIBF5e3hX6M+fdQo/P1rH8aeC73xaYom1WG0toJBLGgtS75xjlvMAPfsKANjxO+qXegXcGj3C2186gRSNxjkZ57EjIz71V0P+0rbQLSDV7hbm+RMSyr0Y5OPrxgZ74q9a2t0luFvLiKeYdXiiMan/gJZv51S1zR9S1Cye2sdSisFlQo7m3Mr8/3TvAH5GmBzul2WoavNea1bao9ml/KfLRYEfMSZVDlvUAt/wACrnba2m8I/FiOG5uDNBrKcylAgLsfQcZ3D/x6vQtB0680bTIbG5vIbtLeNYomS3MRCqMfN8zA9umKwfF/hK78UXNrK+qQ2gs3ZoTHakuM46tv56DsKAOrS3VTyatwkJ0x+VZFm91HbBL2eO4mHWSOIxgj6Fjz+NXYyT0oAXxPdpF4N1lj2spv/QDWhoGI/D2nREYMdtGp/BRXL+NWMnhaSxU/vdQmis0+ruAf/Hc11iMEACrgCkAa1bzXmh3tvbuUmlhZUIOOccc14E6tG7I6lWU4IIwQa+gGmbHIriPF/hAaq76hYAR3eMvH0Ev+Dfz/AFoA4jSfEmq6M4NnduEHWJzuQ/gf6V6b4X8dWeulLW5C2l8eAufkk/3T6+x/WvIJrea1maKeJ4pF6q6kEUisUYMrFWByCDgigD6LxS1yfgTxPJrumSQ3bbru1wGb++p6H68HP/166kyAdjQAPHu74qvLEQPvU9rnafu1BLdntQBA6kGonI6USXBY9KYpJNMC1bCtCNcDrVCFWJyDVsbgKQFiio1kPen7gOvFAC0UzzU9aKAMsHJqxGpIqQWxHOKkWNl7UAMCsKCW9TUwjJ6ikMTdiBQBFlh/FSl2HcUphI6nNN8rnJzQBFJIT0aq5dgeCTVtlGakWJGHIFAFANI5xg1Zit3P3uKsrEi9DUoGBQBzXifwZb+JFhf7S1tcQgqH27gR6EZFY1h8K7OJt1/fy3H+xEojH4nk/wAq76mySJFE0kjBEQFmYnAAHU0AUbLTNL8P2T/ZoIbSFFy7nrgd2Y8n8a4nXficyytBo0KlRx9olB5+i/4/lWD4x8YTa/dNbWztHp0Z+VehkI/ib+grlqAPWfAfiy+1+a6tr8I7xKHWRV28ZwQR0rtK434b6I+naI99Mu2W9IZQeoQdPzyT9MV2VAHLWZ/sT4g3lm/y22uILqD0E0ahZV+pXY34GuprG8T6NLq+lq1m4h1KzcXFnKeiyL0B/wBlhlT7GpfD2txa/o0d4iGGUExzwN96GVeGQ/Q/pg0AalFFFAB2qpKqhuTVuqsyFjkCgCszjoBTMnFTEY64ppyTigCHyy/pSG0B6kVa2EjpVeVWU9xQBA1qo6UeUR0anYY9zWdrmsroWlvdMhllJEcMI+9LIeFQfU/1pgZ04Gr+OrW1U7rfRkNzN6GZwVjX6hdzfiK61FY9KwfDelyaXpzG6cS3905nupR/FIeoHsBgD2FbaCTscUgOX8ceJr7QZba2stivKpdpGXdxnGB2rO0P4ih5Vg1mEKpOPPiHT/eX/D8q0/iFosuoaIl9GpeWyJLAdSh6/lgH868soA94udH0nXrFDPDDdwuMpIp7eoYc1yuofCuzkYvYX8sA/uSqJB+BGP61zPg3xdL4fvBBcMz6fK3zr18s/wB4f1FexxyJLGskbB0cBlYHIIPegDm/C3hCDw4szidri4mABcrtAA7AZNdEIx3zUlFAEZgRhiq72inscVcooAzGswOgNIsIQ8itPA9KaYkP8NAFHcF6UG4daueRGf4cVG9svYZoArrd881KLlWFRPbgfw1EEIPSgB7yZPFFNC5NFAGrRRRQAUUUUANcEjiqcruMjdV6q8q/7NAGe0koPU0ouHVenNTNhTkio2ZT0GaABLmQ8mpTdsB1qDI7rTGU5yOlMC2t2x6muR+I+vPBpMOnRNta7JMhB/gHb8Sf0NdErYPIrnPFvhWfxBLbz2s0cckSlGEhIBGc5yAeaQHmFdh4K8GSazcJf30ZTT0OQDwZiOw9vU/h9Og8P/Dazt2E+qSi8cciJeIx9e5/Suu1XUbbQdFlu5FVYoEwiLxk9FUfoKAK+u+I9O8N2qtdMd7D93DGMs2PbsPeqHhfxpb+Jbqa2Fs1tNGu9VLbgy5xnOBg8jj3ryTVNTutX1CS8vJN8sh/BR2A9AK6r4XW7SeI7if+GK3IP1LDH8jQB6vXL6vYXeh6tJ4i0eFrgSgDULFOs6jpIg/56KO38Q464rqKKAKmmanZ6xp0V9YTrPbyjKsv6gjsR3B6VbrmdQ0C7sNRl1bw5IkF1K2+5s5OLe6PcnH3H/2h17g1Y0vxbY314NPvEk0vVB1s7rCs3uh6OPdTQBtuSBwaqvM4PTNXaaUVuoFAFDJc9KmjjH8XFWBEgPC0u0CgBnlL1BNI0AYcnNTZFYOqeLbGyvDp9mj6pqp6WdrhmX3duiD3Y/nQBY1S4tNH0+W+vp1ht4hlmb9AB3J7AVhaRo95reppr+rW724QEWNm/BgU9ZH/AOmjDt/COOuav6f4eu77UItX8RypPdRNvtrOI5t7T0Iz99/9o/gBXSUAVFsgOhxXPeJvFtr4Zu4bZrZ7qaRd7APtCrnHXByeDxXWV5R8Ubdo/ElvP/DLbgD6hjn+YoA7/QfEOm+IrVmtGO9R+8hkHzLn27j3rznxr4Ok0W5e+soy2nyHOBz5J9D7eh/D683pmqXOj6hFeWkmyWM/gw7gjuDXtmman/wkOkR3VvHGlvOuGEnznPQrt/Pr+VAHhFeofDfxCJtJl064Z3e1IMWFLEoe3HoR+oo1j4XWtyTLptybeQ8mOQZQn2x939av+CvB1x4bmuZ7ueKSWVQirESVAznJJA5oA6X7VI33LSY/721f60omuO9qR/wMVYooAg8+UfetZPwKn+tH2uMffWSP/eQ4/PpU9FADI54pf9XIj/7pzT6jkt4Zf9ZEjH1IqM2YH+qlli+jZH5HNAFiiq4S7TpPHIP9pMH8wf6Uu+6XrDG3uJD/AFFAExUHqKiaBeoppluv4bZfqZP/AK1Jtun+/NHEPRFyfzP+FADW8mEFpCFA7k4opy2MO8O+ZXH8TnJ/D0/CigCzRSbx60oIPSgAooqJ54Y/vzIv1YCgCTNI5wKrG9tB/wAvUf8A31mgXtr3uF/WgBsqk9qrMmPUVaN5ZH/l4j/FqTfbyfcniP0YUAVvLyM5NM6HvWgLbcMhsilFqO+KAMw4JqxFHn1qy1kvalFqQODQAqDaODXnPxQ1cy3VrpSE7Ih50nux4H5DP516UkW3qa8V8byPL4z1Av1VwoHsFAFAGBXrfw50r+zvDzXkq4mvm3jPZB938+T+Irh/B/heXxDqQZ1K2MLAzP8A3v8AZHuf0/KvUfE+ojQ/C91cwhUdEEcQA6E8DH0zn8KAOU8T/EW4s9Tez0lIiIW2ySyDdlh1AHoPWuu8N62uv6HBfbQkjZWRR0Vh1/Dv+NeEk5OSck16p8LHJ8PXaHotySPxVf8ACgDuKpano+na1a/ZtSs4bqLsJFztPqD1B9xVbXPEum+H0jN9KweX7qIu5iPX6VcsNStNTso7q0mWWGQcMP5EdjQBi/8ACNanp640XxFcwxjpBfILqMewJIcD/gRpn2rxta/63TNG1Af9MLmSAn8GVgPzrpSwx1FN8wAdc0Ac7/bfivp/wiEefX+00x/6Dn9KQ3Pja7/1emaNp4/6b3Mk5H4Kqg/nXReeoPNOEqHvQBzv/CMalfrjWvENzPGesFkgtYz6gkEuR/wIVsaZo+naLai202zhtYu4jXG4+pPUn3NXNw9RVbUNRtNLsnu7yZYoUHLH+QHc0AWqyvEmtLoGhTX20PIuFjU9GY9Pw7/hTNG8U6VrkUr2k5Bi++sg2kD1+lcx8T70TaDaxxKxQ3AbeRhThW6evWgCLwx8RprrUVtNYESLKcRzIu3a3YEeh9au/ETTJdV0EX0UJU2RLZb7zIcbuPQYB59DXlA+Vg2TuHQ+le5eG9XXWvDFrcT4d3QpKCM5I4OfrjP40AeHAAV6D8LdWKXd1pTn5JB50fsw4b8xj8q57xb4al0DUS0ak2MzEwv6f7J9x+v50ngiV4vGenlOdzlSPYqQaAPbqKTgCopZFWgCbIpvmJ61Se4AzVR58tgUAa/mp/eFHmp/eFYjSvn5TUiSMeCDQBrGZB3zTTcqO1U0DbfSnCJ3PWgCR7vngUguc9akW19TS/ZVz1oAaJy3QUbHJ61IIAtSBQKABF2jminUUAYSalJLxDC7+7fKP1q1El7N964EY9I1/qf8KkitM4yMVbjhWPp1oAgGnQsMzF5m9Xcn9OlTJa28X3IY1+iipaKAAADoMUUUUAFMaCJ/vRI31UGn0UAVzp9oTnyEU/7Ix/Kk+wxj7jzJ/uyN/U1ZooArfZpl+5eSfR1Vv6UYvV6PBJ9VK/1NWaKAK3nXS/etQ3+5ID/PFc9rHhXR9a1P7de297DKQA/lj5XxwCcA9uOMV1VFAFCxbTLC1S1tDFbxIMKn3f5965L4o3iHQrOCORWEk+47TnICn/Gu7IDDBAI968/+Klmg02wuEiVQsrISFx1Gf/ZaAPM69a+G9pJD4TEmMCeZ5AfUcL/7Ka8qtLOS9vIrWBN0szhFA9TXumn6Mmm6Zb2kNxNiGMJkP1Pc4PqeaAPJPG14154uvSWLLC3kqPTbwR+ea1/htqpg1ObTXY+XcLvQZ6OvX8xn8hXM+IEZfEupqWYkXUvJ6n5zTvDUrweJ9PZHKs0ypkDpu+X+tAHtUkh7VAXkz14pGt5yv/Hw3/fK/wCFVZLOb+KeU/QgfyFAFsFj1ahrgQ/ekVR7tistrbB+bzG/3nNSRKiH5YkB9cUwLw1L/nmjy/7q8fmeK89+ImtT3uoQ6cR5aW672XOcsemfoP5136yHHJryHxJcG58TahIeomZP++fl/pQBc8EXK2vjCxLcrK3lMD33DA/XFd/8S7IzeFPOUZ8iZHPsDlf5sK8y8PE/8JNphHa6iP8A4+K9t1G3j1XSbmxkOBPGU3ehPQ/geaQHgWK9P+F7GTRbuLOfKn3AegKj/CvN7q2lsruW2nXbLExRh7ivSfhTCV0zUJ8HDyqgP0Gf/ZqAOyvbO3v7N7a7hSaFxyjD/ODWDpHg7StF1T7dbCZpQCEEjhgmeDjj045zXVEA9aYYkPagCs8xx1H5VVkct0JrRMCH1pRAg7CgDH/eHtmnCEnkrzWuIkH8Ipdi/wB0UAZHkvnhanitXPUYrQ2L6CnAAdBQBXW2IHWniHHQ1LRQAg4FLRRQAUUUUAFFFFADEVgOTT6TJ9KWgAooooAKKKKACijOKaXAoAdRTPNUU37QgNAEtFReevbNJ51AE1FQ+cfQVIHz1FADqztc0i21zSpLG5JVX5Vl6ow6EVo0mB6UAcr4b8DWfh64N20xu7nGFdl2hB7DJ59811K9OlGRS54oA8W8e2TWfjG7JXCT7ZkPqCOf1Bqh4ZhafxVpiKOftMbfgGBP6CvSPH3huXXLGK5s4993bZGzu6HqPqOo/GsHwD4Yv7fWv7SvrSW3S3BEayqVLMRjoewBP6UAelGH0IpjQEjnFI1yV6ikN1nsaAKc1uxJxzVfyGU/crU84N0WmsCewoAzhGx/hA/CvHPEELw+I9QRxg/aHb8CSR/OvbyDXnXjjwxfTax/aFlayXCXAAcRKWKsBjoOxAH60AYfgqza78VW2ASsOZWPpgcfqRXsUX1rlPBHha50iykubuPZc3GPkPVFHQfU9fyrq9jp2oAwvEXgqx8Q3C3QnNpdYwzqm4OO2Rkc++a3NC0q10PSorG1JZU5Zj1dj1JpN7dzilWQg8YNAGjRVaOc4wacJzntQBPRTVbcM06gAooyPWigAooooAKKKKACkyfSlpDigBplUdaTzkPeo5Sn94VCDHnJNAFrzh6GioVKA8UUAWqKKKACikJwKYZkHU4oAkqJ2k/hGKT7VH61HJdp2NABls/M+KUyJjk5qjLPk8GofMZujUAae+M9DSGNWPGKzkVweWxVgZA+8aALOAncUgkUHmoBgnnmnBDjgUAT5Rjw9SAjHBqBLck5PFTrFjoaAHeYMdaX749BQIx35p4AHSgCPyh6mnBfc06igBm3mgjA5NPppQGgCEoGPNNaJRU4jApTGp7UAV1iX3/OpPLXH3hTzHkcGoZIyvrQAjKo/iFChc8MKhKknrSCJt3LcUAXAwA+8KikBPINMVQO+amVcjGOKAKUgPpTFjcn0q68C5zzT44loAgihJqcQj6VMAAOKWgCNUK9Kd83pTqKAGbWPoKeOlFFABRRRQAU1jtFOooAhaVsdCKpzSSAnGa0cD0prRI3UUAYzNI3JqPcx4LYrYktEboKpTWe3ouKAKqyOv8AESKKGhkHbiimBul1HU1G9wF6CqPmkr1pmWJpAXDd7uMVWlIY5oVBjpUkaDPSgCm4f+E1GBL3Fayxp3Gaf5MZHSgDKSAt1FTrbKvUVcKBehoEYbvQBAsEZp4t1JwKsLAo96kCgdKAKgsyDkYqZYSo61NRQA0KB15p1FFABRRRQAUUUUAFFFFABSZbPSlooAKRhuGKWigCI26mmm3A6VPSE4HSgCsV2dOKaJyG5psxycjNQZPegDQWYHqwqQMp6EVjPIy96j+1sPWgDd3D1FG4eorEjndz1NTo7lsE0Aam4etLmq0eRjrU2760APopgyO9PoAKKKM0AFFJuHrRkUALQSB1NQuxzjNMJx1oAs5FRucjmo/N464qMye9AEMw54oqcOp4NFAEHkcYzzTktGJzmr+wZziloArC145ani3Ue9TUUAQmNs8VIq7R1p1FACFQe1IEAp1FABRRRQAUUUUAFFFNckDigB1JuHqKpSSkHkmoHlPY5oA1N6+opayUuWU1OL0+lAF+iqa3ZJqeOXf1FAEtGaQ9Kaq85zQA+iiigAooooAaUU9hVeW3J+6BVqigDJmtXI7VXNuyjmtmVOOBVcwFjyOKAKCfu+1TJKpbnirH2RSOn500WR3ZxQBMj9MGpg2etQrblanCcUAAIPbNOB9qAuO9AxQAjbscVHh+9TUEZoAh3eoJqVTkdMUuMUUAIUB6imGFT3NSUwyAUAM8hR70hjUdqHkJ6Eio9/qaAHeSDzmimlxjqKKAJFuozUqyK3Q1m+Sc5FTojKM0AXaKgSYg4PNSCQHsaAH0U1nwOlV5JgOSKALJYCo2lK/w5qqbhPTmnCQsOKALCzBuCMVIAOtVRnNTByF5wKAJcUhOKhM3P3qQvu70ATFwBmoWmzxg09F/2uKdtXvg0AVHTdzULQg8VolEPamGEHtQBQSLacVOsKsORUptiTxgU9LcL1OaAI0tccjFWEXaMGnUUAFIBilooAKKKKACiiigAooooAKKTIpruAKAHYpQMVWM/PTFSLNnsaAJaY2QOlKPmHQilwaAISz9ADTVEu7JqfB9aaxcHGMigBykkc06ogGJ9KkGe9AC0UUUAFJgUtFADSgNRyQK3fFSkZppQ4oApPAB3oqw6lf4c0UAcEnxm8AA86//AOSk/wD8RTz8avAI6a8P/ASf/wCIr5PoqrCPq0fGnwFnP9vD/wABJ/8A4ilPxq8BdteP/gJP/wDEV8o0UWA+rv8AhdfgIjnXj/4CT/8AxFMf4zeAGP8AyHif+3Sf/wCIr5UoosB9VD4x/D7POu/+Sk//AMRUn/C5fh6Bxr5/8BJ//iK+UaKLAfVo+M3gDP8AyMB/8BJ//iKd/wALm+H+P+Rg/wDJSf8A+Ir5QoosB9Vt8Y/AJPHiH/yUn/8AiKcnxk8ADr4i/wDJOf8A+Ir5SoosB9ZD40fDwf8AMwH/AMBJ/wD4in/8Lr+Hv/Qf/wDJOf8A+Ir5KoosB9a/8Ls+H3/Qwf8AknP/APEUf8Lt+H3/AEMH/knP/wDEV8lUUWA+tf8Ahdvw+/6GD/yTn/8AiKP+F2/D7/oYP/JOf/4ivkqiiwH1r/wu34ff9DB/5Jz/APxFH/C7fh9/0MH/AJJz/wDxFfJVFFgPrX/hdvw+/wChg/8AJOf/AOIo/wCF2/D7/oYP/JOf/wCIr5KoosB9a/8AC7fh9/0MH/knP/8AEU0/G7wB213P/bpP/wDEV8mUUWA+sv8Ahd3gH/oO/wDkpP8A/EUv/C7vAP8A0Hv/ACUn/wDiK+TKKLAfWX/C7vAOf+Q7/wCSk/8A8RSf8Lu8Bf8AQd/8lJ//AIivk6iiwH1efjd4D7a5n/t0n/8AiKZ/wuvwG3XXAP8At0n/APiK+U6KLAfVg+Mvw/6/8JBj/t0n/wDiKmT40/D5f+Zh/wDJOf8A+Ir5NoosB9a/8Lt+H3/Qwf8AknP/APEUf8Lt+H3/AEMH/knP/wDEV8lUUWA+tf8Ahdvw+/6GD/yTn/8AiKP+F2/D7/oYP/JOf/4ivkqiiwH1r/wu34ff9DB/5Jz/APxFH/C7fh9/0MH/AJJz/wDxFfJVFFgPrX/hdvw+/wChg/8AJOf/AOIo/wCF2/D7/oYP/JOf/wCIr5KoosB9a/8AC7fh9/0MH/knP/8AEUf8Lt+H3/Qwf+Sc/wD8RXyVRRYD61/4Xb8Pv+hg/wDJOf8A+Io/4Xb8Pv8AoYP/ACTn/wDiK+SqKLAfWv8Awu34ff8AQwf+Sc//AMRRXyVRRYAooopgFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFetfBi08OeKNSudK1/QNNkitbYSLc/vFkZjIiAMd+OS/oK8lrtfh9I8WkeMZI2KOmjllZTggiaLBFAF/40+CLfwZ4zT+zoPI0y/iEsCAkhGHDqCeeuD/AMCFed19KeM40+KfwCtdfgUPqNjH9pYKOQ6fLMv0IBYD2WvnXS9OuNY1a0060TfcXcqwxr6sxwP50kB7R8EfhvoeuaFPqniOyjuzeSMllFIzD5I+HcYIz8zAf8B9685+Is1jB4u1LSNP0ax0630+7khRrcPvkCsQNxZiO3YCva/BOo24+Nf/AAjOnPu07w3or2MZH8cgki81/qW4P+7XhnxF/wCSmeI/+wjP/wChmgDqPgzaaP4j8VReH9X0GwvIXikl89vMEwI5AyGAx+FSeNtY8OeF/GupaLbeBtHmhs5AivJJPuYbQecP70z9n/8A5Kvb/wDXtN/6DU3xO8BeK9U+JetXtj4fv7m1mmDRyxwkqw2gZBoAn8A3/hDxj4ifQ9Q8HabYyXNvJ9llgklz5oXIB3OewP4geteU20wt7qOYwxzCNgxjkBKvjscEHH411/izR7n4deJNC+xs9pqkNjBeStncUnJYng5HGAMdOK4wnJJPf0pge9W2keFW+BB8by+ENMbUFBzCrTCI4n8rpvJ6c9etedQ+KvBtxKBqXgGBEJ5ksb+aNlHqFYsDXpNt/wAmdy/Rv/S2vAaQHp3iT4W2Nx4OXxh4IvZ9R0nBae2nA8+3x97OOu3uMcDnJHNeZxv5cqOUVwpB2t0Psfavcv2adTka+13RZDvtpIkuBG3IBB2tx7hlz9BXlHjbR4/D/jnWNLh/1NtdOsY9EzlR+RFAHrfg7RvDGu/B/WfFN54T0sX2nCfYkZmEb+XGHGRvJ5J5wa8etUXxJ4tsraOyt7IXtzFAIbYMEXcwXjcSe/rXtHw0/wCTaPFn0vP/AEQteE6dqF1pOpQX9lL5N1buJIpNoO1h0ODkUAej+NPEfgzRPFt7pmi+CtLu7WzfyTNNLNl3HDYw44B4/DPeut8P6R4S1f4Pal4vl8HabHd2YlKwrJL5Z2AYz8+e9eBMxZizEkk5JPevoDwT/wAmta//ALtz/IUDPPNL8aeFH1a2TU/Amkx2LSATvDJPvVSeSMvzjrisr4k6NaaB8Q9VsLCNY7JXWSBVOV8t0V1we4w1cvVq/wBTvNUkhe8mMzQQpboSACEQYUcdcDjJ5piOr+Enh/T/ABN8RrPTtUsnvLNkkkkVXKBdqkgtjkjIAx7irPxm8JReE/iFPHZwLBp96i3NuiLhUB4ZR9GB47AimeHppPC/ww1fXonMN/q86aZaOOGWNcSTMPY4RfrXpnxXgj8ffBbR/GNqgNxaKssu0ZwrYSVfwcD8AaQHzxXV/D74f6j8QNcazs3WC2gAe5uXGRGpPGB3Y4OB7GuUr6O+H8J8Kfs26nrdsPLvbuC4uN/cNzGn5bQfxpgcBr2ueBfBmoSaR4e8M2uvS2rFJtQ1R2kV3HBCoMDA9eM/qaWmax4J8WX0en69oEHh2W4ISPUdLkZY42PTfE5I256kdP1HntFAHbfFnw1p3hLxx/ZGlxslvDawnLNuZ2K8sT6nrxxXafBLRvDvjY39jrPhrTpDYQxlJo/NV5M5BLfPgnjsBXk2t69f+IbyG61GQSzRQR24fGCVRcDPqcdTXsX7Mn/IY8Qf9cIf/QmpAeTeKr62u9anitdJstMitpXjVLUP8wDYBYszZPHtWt8Ovh3qHxB1l7e3kFtZW2GublhnYD0AHdjg4HtXOa1/yH9Q/wCvmT/0I19BeGYf+EP/AGX73UrYGO7vbaSdpBwQ0jeWpB9l20Aee654i8C+E72TSvDXhaz1w27FJNR1R2lErDg7UBAx7jGfTubfh208FfFCY6OdKTwt4gdGNtNaOWt5yBnaUbocZOB1x17V5PVzR9Sl0fW7LUoGKy2k6TKR6qwP9KYFjxJ4d1Dwpr9zo+pxhLm3PJU5VwRkMp7giup+FJ0jU/F1loWs6HYXtpcmVnnkEglQLGz8FWAx8voeteh/tL6NCbXRddRcS7mtHYD7ykb1/LDfnXmPwm/5Kbpv/XO4/wDSeSkB33xg+FOm2Og2/ijwjbqtgkYNxFCxdSh5WZSSeOefbB9a8UtZxbXcczQRXARtxjlBKP7HBBx+Ne5fAf4hxyIfBOtuskEwYWTS8g5+9Cc9jyR+I7gVw3xa+HkngTxMWtkZtHvSXtX67PWMn1Hb1GPegCTxPe6TD4E0C9tfC2kW11rENwZpUExMZSUxgpmQgcDPOea5Hw/qEGn6ohuNLstSjlZUMd0HIAz1G1lINbvin/km3gb/AK4Xn/pS1cpZf8f9v/10X+dMD3P4uab4T+Hk2lJYeDdNuhfLKX8+Sb5du3GMOP71ef2XjXwyb+AXvgLSFtTIomMUk+8Jn5sZfrjNeq/tB+F9c8RXOgnR9Kur8QLOJDBGW2ZMeM/XB/KvJdW8A33h34bNrOs2E9lfzapHawpMCpEXlSMx2+7Bef8AZNIZD8UtI0/Q/iNqNnpMKQ6fthkt1QkrtaJGyCfcmt34f+AtMufCGp+N/EqSz6Tp24RWcTbDcuMdW6hckDjvn058+v8AUrvVJYpLyYzPDCluhIAIRF2qOOuAAM9a9++CWq6J4n+HF74G1Bgs4EoaIkBpYnOdye6k/hwaBHmq+NfCurTiz1jwRp1lYOdon00vHcQD+9kkhyPQjmqvxR8O6V4Z8T2djozebZvp8EyzZz5xYHMn/AsZ44q748+DviHwZJNdRRNqWkqSRdQrkov/AE0Xqv16e9cTf6peamLUXk5m+yQLbQ5AG2Nc7V464yetAFSiiimAV2fgL/kB+NP+wK3/AKOirjK9E8BaOE8O+InudW0W0Op6Ybe2S41OBHZzIjcqWyvCn72KAOt/Zx8TrHf6j4VumBiu1NzArdCwGHX8Vwf+Amq9h4SX4aeMfFniO5i/0TQYz/Zm8cSSzDEQ99oJB/PtXl+kaheeDPGNpfxvC9xp86ufImSVHHdQ6EqQQSOD3r1H4/eO7XXU0jSNKuFmtDEt/KyHILMP3YPuFJJH+0KQFL9naWS4+KN9NK5eSTT5WZmOSxMsZJNcN8Rf+SmeI/8AsIz/APoZru/gOtpoHiebXNW1jR7Czms3hQT6jCshYuh5TduH3T1Arj/iVYbPG2q6nDfade2l/eSywvaXsU52sxIyqsWXj1FAG9+z/wD8lXt/+vab/wBBrM+LN/eRfFfXkju50QTjCrIQB8i1sfA2O20rxlFruparpVhYrDJH/pN/DHIWIx9wtu/Eil8f+E08R+PdV1ew8T+Fza3UoeMvq8KtjaByM+1AHJ+IdZuPHWr6HFbRTTagtlBpxD4zLKpKgg575HJxzmuduraWzu5rWddk0DtG6gg4YHBGRweR2r1n4b+FtL8LeKxr+u+J/Djx6fC8sEMGpxSNJLtIHAPbJP1xXlCrNqF+AXTzriTlpJFjXcT1LMQAPckCmB7vbf8AJncv0b/0trwGvonTYtIk/Z7Pg658V+HbXVHRzhtThZAfPMgBZWPUYHGeteYWXwxSaUfbfGvhOzhH3mGppK2PZV6n2yKQHdfszabI2q65qhUiKOGO3DY4JZixH4bR+Yryzx/qsWt/ELW9QgO6Ga7fy2/vKDtB/EAV6Jr/AMRdB8HeA/8AhDPAk73TyBlu9TKFNxbhyvcsemegAGCeo8cjQySLGpUFiANzBR+JPA+poA99+Gn/ACbR4s+l5/6IWvAK+g/A507R/gjrvh2+8RaBDqd+tx5UX9qwMPniCrlgxA5FeC6hYS6bevazSW8jp/FbzpOh+joSp/OgCtX0B4J/5Na1/wD3bn+QrwS1tpLy6jt4miV5DgGWVYkH1ZiFH4mvf/C/9m6b8CdU8M3XiPw/Hql2s3lx/wBqwFfmAxlg2O1DA+e6VEaR1RFLMxwABkk1a1PTZtKvDbTy2srgZ3W1zHcIR/vRsR+Gc13Xwt8K6fJ4n07Wtf1zRLDTrVxcCKfUYRLKw5UbN2V5wTux0ximBo+Lb7wjosel+EdW0vUb2bQbcRyPa3axR+dIA8vBQ5O44zntXffB7XPDXibw5rHg2xsby1tfKZzFdXCzMySfK+0hRgA4P1avDPGumXNl4jurq41TTdUN7PJMLixvI51YlskkKSV6/wAQHtnFdD8HJp9H8d2OsvqGm2dgpeG5a6v4YSUK8/IzBjzgjA6ikBxWtaVcaFrt7pV0MT2czQvxjJU4yPY9a+iPB8g8S/swXdhbHzbq3tLm3ZB13qWdV/FSv51w/wAbdH0nVvEr+I9A1zRbyOaAG6ii1GHzA6jG4Luy2VC8DJyPeub+F/xJufh9rMhkja60u7wLmAHkY6OvbcOeO449CADhqK9S8QfD7RPEupSar4G8RaTJa3TGQ2F1cC3mgY8lQrYyvp0x0561naf4Q0HwrepqHjLWrG5jgO5dL02YXM07DkK5X5UX1yeaYHIa5oN54fure3vdgluLaK6CqSdqyLuAOQMHB5Few/syf8hjxB/1wh/9CauJ+Mmtab4g8ff2jpVxHcWk1nAVKEfL8v3SB0I6Edq7f4CSWHhaTUr/AFrXNFso76GLyUk1KDzOCT8yhsr1HBwfakB4xrX/ACH9Q/6+ZP8A0I19D6VMnif9la4t7ZvMmtLJ4pEHVWibfj67Qp/EV4N4r0uTTdeuXa6sLqO4leSOSzvIrhSC2edjHb16HFb/AMMPiRP4B1eVZ4mu9IvMLc24PI/21zxkDPHccehABwtW9KsJNV1iz0+LPmXc6Qrj1ZgB/OvQta+HGj67fPqHgbxHpVxYzkuLK6uRBPBn+HD4yOuCcfj1rS8K6X4X+Ft1/wAJD4i1ux1bWIFP2PTdOl87Y+CNzsOAfrwOvJxhgdT+0vqcEehaLo6uPOedrkoOyqpUH82P5GvKfhN/yU3Tf+udx/6TyVj+LvFV/wCMvEtxrOokCSX5UjU/LEg+6g9h+pJPeuj+FFgkXi601m71LSrGzgWZGN1fwxOS0TqMIzburDnGKQHCRSyQTJNC7RyRsGR1OCpHIIPY19P+FdZ0z42/DK40bWCq6pbqFmIA3I4HyTqPfuPqOhr5r1bSptHvfs009nO2Nwe0uo7hCM4+8hIB46Hn2q/4O8V33gzxPbaxYHLRHbLEThZYz95D9f0IB7UAdP8AEnQr3wz4W8JaPqCBLm0S8RsdGH2liGHsQQR7GuCsv+P+3/66L/OvWfj1r+n+Jh4X1XTZhLb3FpI455U7hlWHYg5B+leaeHtKl1XVY0jubK2EbK7yXd3HbqBn1dhn6DJpge0/tL3Vxb3XhzyJ5ItyXGdjlc8x+leSSeKpbn4eSeHLp55pBqSX0TsdyhfKdHGScjkoR269O/sPxrg03x3Poz6N4p8OMLNZhJ52qQp94pjHPP3TXmlj8NfMv4EvPFnheG1aRRLImrwsypnkgZ5OKQHJ6hpN7pS2hvYDD9st1uocsDujYkK3B4zg8Hn86sXel6joEWlal5pi+3Q/araaFyGUB2XrxhgV7eorovi7qVhqPxEuV0qaGfTrOCG1tngcOhRY16EcEAkj8K6WEeE/E/wc8N6Jf6/Z6br9o1wbZ5slFBlY7JWH3AwKkE+lMDT+Hfx8v7e8g0vxay3dnIRGL7GJIu2X7MvqevfmsT49+EdP8NeL7a70yJbeDVImlaFBhVkU4Ygdgcg49c1j23w0W0vo5Ne8TaDZaajBpZYb5JpHTv5aLlmJ+lV/ih46HjvxX9rt43h0+1j8i1jf720HJY+5P6AUgOMooopgFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFaGj6FqWv3L2+mW/2mZF3FA6qceuCRms+vRPh6P7Jv2I4nSwm1Cc91QIRGv4hy59dyelJgcFZ2Nzf30dnawtNcSttVF6k/570/UdNutJvXtL2NY504dBIrlT6HaTg+1dv4Nt4vD8t5f3CAy6bB9puyf4G/5ZW4PZi2C3+6F4+YHMOhFrezu79Gvtb1+TzLa1LFVCs3+tkIwfmOcAEcZJ9KLgcjRXcweHNEvPiXJo9rHI2m2nE0jS8YQZlct2GQQMd8H2NKz0nRtYS8e2gms9P0wma5v3l3tJGeFRUIADMeBz9c0XA5Oiun0PSNO8SytBFDJpy2pe4uLkvvRLZRznPV846YBz0pb3TNLufCV5rFjaSWcNveJbW7SSF2nBVi27tuGFPy4HJHPWmBy9W7XS7y8sLy9gi3W9kqtO+4AIGO1evXJ9KZYWUmoXawRsiA8tJI21I17sx7AV287JY/CnVI7cILWe+hto2V1dpCoLszFSQCcDjPAAHPUgHAUV248IWl3a+G7C3ili1TVCZ5mZ87Lfs5HQZAZh7DGTUej6NoGqa9rc3lypothFJIJDIeFA2oc9SzNggfUc9lcDjKfDE006RL952Cjgnk/Tmurs9D0zVNGfV1tWsLKzPk/vbsbryU8gAsAFwOWxn2GaueH7bRodffWoFD2WiWgubjG7y5LnJCKm75sFiuM91NFwMC58JapBrd7pUaRXVzYRGafyZBtRQAScnHTI/GsSuuGnRX/g651q6iml1fUr4QWzCTmVy26Q7fTkD6/lV+18J6SniaHwzIr3V2sTPf3gkIS2IQthAODt4BLZyeMCi4HBUUUUwCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAnspLWK7R7y3kuYVOTGkvllvbOD/Kt3TPGM2k6jrN/bQf6VqMTQxu7BvJDMCewBwBgcADj6VzdFAG7J4ht/8AhEZNFgs5o5J7gXM9y1wGMpAwARsHHU9ep71q2vj2K38R2usvphkuILVbYDzhhNsZQFPl+XnnnPcfXjaKVgNu18RfYtM1a3t7QJPqSrE0/mZKRA5ZcY5LcZOfwpul67FZ6BqOkXNtJLBfPHIWikCMpQkgcg5BzWNRTA3NN8Qx2K6hbmz22d/ALd0hfa6gMGzuIOScHOR37cCo9b8QPqlta2NvbrZabZAiG2Vt3J6uzcbmPrgewFY9FAGnc6jYHRY7KysZ7eUvvmme4D+d6DGwYA7c9+c8YuXHiG0k8GwaDDp0sflXJujM1yGDuRtOVCDjHHWsCigDtpPiBFJrGp3/APZsiG/tPsoCzjMQwo2qdvC4BGMZ5znpWCde2eF5tHt7UQfabn7RPKrk71A+SMDHCg5PJPNY9FKwG4degn8MWekXVpI4spZJY2jl2q5fH3xgk4x2I4OOOtEHiCKHwrdaSbEGW6uhcPKH2qQFwqlQOQCSRyBnHWsOimB0s/i5Db6BHbaeI20YKyl5Cys4fezAADG4gZznpxjut34uQQamum2b2txqzs13cyS+ZIVY5Ma4A2rnr3NczRRYAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD//Z";

export const SAMPLE = {
 "books": [
  {
   "id": "ejemplo-meditaciones",
   "title": "Meditaciones",
   "author": "Marco Aurelio",
   "pages": null,
   "synopsis": "Apuntes que el emperador romano escribió para sí mismo, sin intención de publicarlos. En doce libros breves se recuerda cómo vivir con serenidad: aceptar lo que no depende de uno, cumplir con el propio deber, tratar bien a los demás y tener presente que la vida es corta. Es uno de los textos más leídos del estoicismo.",
   "status": "leyendo",
   "cover": SAMPLE_COVER,
   "startPage": 0
  },
  { "id": "ejemplo-quijote", "cloth": "#2F4B63", "title": "Don Quijote", "author": "M. de Cervantes", "pages": null, "synopsis": "Un hidalgo que leyó demasiadas novelas de caballería sale a recorrer La Mancha como caballero andante, con Sancho Panza como escudero.", "status": "pendiente", "cover": null, "startPage": 0 },
  { "id": "ejemplo-orgullo", "cloth": "#8A5A2B", "title": "Orgullo y prejuicio", "author": "Jane Austen", "pages": null, "synopsis": "Elizabeth Bennet y el señor Darcy se juzgan mal desde el primer encuentro, en una Inglaterra rural donde casarse bien lo decide casi todo.", "status": "leido", "cover": null, "startPage": 0 },
  { "id": "ejemplo-cumanda", "cloth": "#4B3A66", "title": "Cumandá", "author": "Juan León Mera", "pages": null, "synopsis": "Novela ecuatoriana sobre el amor entre Carlos y Cumandá en la selva amazónica, en tiempos de conflicto entre blancos e indígenas.", "status": "pendiente", "cover": null, "startPage": 0 }
 ],
 "sessions": [
  {
   "id": "ejemplo-s1",
   "bookId": "ejemplo-meditaciones",
   "day": "2026-12-21",
   "moment": "mañana",
   "pages": 16,
   "minutes": null,
   "note": ""
  }
 ],
 "notes": [
  {
   "id": "ejemplo-nseed00",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Magnánima",
   "context": "devota, magnánima y humilde",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200000
  },
  {
   "id": "ejemplo-nseed01",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Endilga",
   "context": "le endilga el hecho con enorme gratitud",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200001
  },
  {
   "id": "ejemplo-nseed02",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Antitética",
   "context": "posición antitética de los que ejercían la retórica",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200002
  },
  {
   "id": "ejemplo-nseed03",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Intransigente",
   "context": "receloso e intransigente",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200003
  },
  {
   "id": "ejemplo-nseed04",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Bucólicas",
   "context": "residencias bucólicas",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200004
  },
  {
   "id": "ejemplo-nseed05",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Sesudo",
   "context": "sensato sesudo y legista",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200005
  },
  {
   "id": "ejemplo-nseed06",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Legista",
   "context": "sensato sesudo y legista",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200006
  },
  {
   "id": "ejemplo-nseed07",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Casta",
   "context": "virtudes de un romano de vieja casta",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200007
  },
  {
   "id": "ejemplo-nseed08",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Ecuánime",
   "context": "gobernante ecuánime",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200008
  },
  {
   "id": "ejemplo-nseed09",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Frugal",
   "context": "carácter práctico y frugal",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200009
  },
  {
   "id": "ejemplo-nseed10",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Sosiego",
   "context": "le ofreció un largo ciclo de sosiego",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200010
  },
  {
   "id": "ejemplo-nseed11",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Frívolo",
   "context": "frívolo, afectuoso de los placeres y las ostentaciones",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200011
  },
  {
   "id": "ejemplo-nseed12",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Donoso",
   "context": "ambiente donoso y libertino",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200012
  },
  {
   "id": "ejemplo-nseed13",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Apoplejía",
   "context": "",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200013
  },
  {
   "id": "ejemplo-nseed14",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Fastuosos",
   "context": "el emperador dictaminó unos fastuosos funerales",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200014
  },
  {
   "id": "ejemplo-nseed15",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Onerosas",
   "context": "guerra de largas y onerosas operaciones",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200015
  },
  {
   "id": "ejemplo-nseed16",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Suntuosidad",
   "context": "ofrecer todos los objetos de suntuosidad de su propiedad",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200016
  },
  {
   "id": "ejemplo-nseed17",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Caudillaje",
   "context": "transformado por los apremios del caudillaje en un emperador peregrino y táctico",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200017
  },
  {
   "id": "ejemplo-nseed18",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Peregrino",
   "context": "transformado por los apremios del caudillaje en un emperador peregrino y táctico",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200018
  },
  {
   "id": "ejemplo-nseed19",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Luengo",
   "context": "sedimento amarillo y la bruma gris, costeando el luengo río",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200019
  },
  {
   "id": "ejemplo-nseed20",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Catervas",
   "context": "luengo río, contra las catervas de unos hostiles",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200020
  },
  {
   "id": "ejemplo-nseed21",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Enardecida",
   "context": "concedió al entusiasmo público, enardecida en escenarios difíciles",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200021
  },
  {
   "id": "ejemplo-nseed22",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Daimon",
   "context": "expresada en el daimon interior de la conciencia propia e irradiada",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200022
  },
  {
   "id": "ejemplo-nseed23",
   "bookId": "ejemplo-meditaciones",
   "type": "palabra",
   "text": "Cofradía",
   "context": "testarudez estatal contra una cofradía ilegal, pero consentida",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200023
  },
  {
   "id": "ejemplo-nseed24",
   "bookId": "ejemplo-meditaciones",
   "type": "personaje",
   "text": "Sin nombre",
   "context": "",
   "meaning": "",
   "relation": "Padre",
   "page": null,
   "createdAt": 1797865200024
  },
  {
   "id": "ejemplo-nseed25",
   "bookId": "ejemplo-meditaciones",
   "type": "personaje",
   "text": "M. Anio Vero",
   "context": "Importante político romano, prefecto de Roma y cónsul en varias ocasiones.",
   "meaning": "",
   "relation": "Abuelo paterno (figura paterna)",
   "page": null,
   "createdAt": 1797865200025
  },
  {
   "id": "ejemplo-nseed26",
   "bookId": "ejemplo-meditaciones",
   "type": "personaje",
   "text": "Domicia Lucila",
   "context": "",
   "meaning": "",
   "relation": "Madre",
   "page": null,
   "createdAt": 1797865200026
  },
  {
   "id": "ejemplo-nseed27",
   "bookId": "ejemplo-meditaciones",
   "type": "personaje",
   "text": "L. Catilio Severo",
   "context": "También político, procónsul de Asia, gobernador de Siria, un par de veces cónsul y prefecto también.",
   "meaning": "",
   "relation": "Abuelo materno",
   "page": null,
   "createdAt": 1797865200027
  },
  {
   "id": "ejemplo-nseed28",
   "bookId": "ejemplo-meditaciones",
   "type": "personaje",
   "text": "T. Aurelio Antonino",
   "context": "Más conocido como Antonino Pío. No solo era padre adoptivo de Marco Aurelio, se casó con su única tía, llamada Anita Faustina, por lo tanto fue tío político, padre adoptivo y suegro de Marco Aurelio, su sucesor.",
   "meaning": "",
   "relation": "Padre adoptivo",
   "page": null,
   "createdAt": 1797865200028
  },
  {
   "id": "ejemplo-nseed29",
   "bookId": "ejemplo-meditaciones",
   "type": "personaje",
   "text": "Cómodo",
   "context": "",
   "meaning": "",
   "relation": "Hijo de Marco Aurelio",
   "page": null,
   "createdAt": 1797865200029
  },
  {
   "id": "ejemplo-nseed30",
   "bookId": "ejemplo-meditaciones",
   "type": "idea",
   "text": "En las meditaciones, la idea de la muerte surge frecuentemente, y sintiendo la suya cercana, está siempre alerta frente a su repentina y progresiva llegada",
   "context": "",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200030
  },
  {
   "id": "ejemplo-nseed31",
   "bookId": "ejemplo-meditaciones",
   "type": "idea",
   "text": "Lo que más le preocupa no es la gloria ni la inmortalidad, sino el olvido",
   "context": "",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200031
  },
  {
   "id": "ejemplo-nseed32",
   "bookId": "ejemplo-meditaciones",
   "type": "idea",
   "text": "Solo se viven las muertes de los demás",
   "context": "",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200032
  },
  {
   "id": "ejemplo-nseed33",
   "bookId": "ejemplo-meditaciones",
   "type": "investigar",
   "text": "Marco Aurelio en la guerra se enfrentó contra los marcomanos, los cuados, los sarmatas y los yaziges",
   "context": "",
   "meaning": "",
   "relation": "",
   "page": null,
   "createdAt": 1797865200033
  }
 ]
};

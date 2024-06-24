interface DatePickerRangePickerProps {
  showTime?:
    | boolean
    | ({
        format?: string | undefined;
        showNow?: boolean | undefined;
        showHour?: boolean | undefined;
        showMinute?: boolean | undefined;
        showSecond?: boolean | undefined;
        showMillisecond?: boolean | undefined;
        use12Hours?: boolean | undefined;
        hourStep?:
          | 4
          | 3
          | 1
          | 2
          | 5
          | 6
          | 7
          | 8
          | 9
          | 10
          | 11
          | 12
          | 13
          | 14
          | 15
          | 16
          | 17
          | 18
          | 19
          | 20
          | 21
          | 22
          | undefined;
        minuteStep?:
          | 4
          | 3
          | 1
          | 2
          | 5
          | 6
          | 7
          | 8
          | 9
          | 10
          | 11
          | 12
          | 13
          | 14
          | 15
          | 16
          | 17
          | 18
          | 19
          | 20
          | 21
          | 22
          | 23
          | 24
          | 25
          | 26
          | 27
          | 28
          | 29
          | 30
          | 31
          | 32
          | 33
          | 34
          | 35
          | 36
          | 37
          | 38
          | 39
          | 40
          | 41
          | 42
          | 43
          | 44
          | 45
          | 46
          | 47
          | 48
          | 49
          | 50
          | 51
          | 52
          | 53
          | 54
          | 55
          | 56
          | 57
          | 58
          | undefined;
        secondStep?:
          | 4
          | 3
          | 1
          | 2
          | 5
          | 6
          | 7
          | 8
          | 9
          | 10
          | 11
          | 12
          | 13
          | 14
          | 15
          | 16
          | 17
          | 18
          | 19
          | 20
          | 21
          | 22
          | 23
          | 24
          | 25
          | 26
          | 27
          | 28
          | 29
          | 30
          | 31
          | 32
          | 33
          | 34
          | 35
          | 36
          | 37
          | 38
          | 39
          | 40
          | 41
          | 42
          | 43
          | 44
          | 45
          | 46
          | 47
          | 48
          | 49
          | 50
          | 51
          | 52
          | 53
          | 54
          | 55
          | 56
          | 57
          | 58
          | undefined;
        millisecondStep?:
          | 4
          | 3
          | 1
          | 2
          | 5
          | 6
          | 7
          | 8
          | 9
          | 10
          | 11
          | 12
          | 13
          | 14
          | 15
          | 16
          | 17
          | 18
          | 19
          | 20
          | 21
          | 22
          | 23
          | 24
          | 25
          | 26
          | 27
          | 28
          | 29
          | 30
          | 31
          | 32
          | 33
          | 34
          | 35
          | 36
          | 37
          | 38
          | 39
          | 40
          | 41
          | 42
          | 43
          | 44
          | 45
          | 46
          | 47
          | 48
          | 49
          | 50
          | 51
          | 52
          | 53
          | 54
          | 55
          | 56
          | 57
          | 58
          | 59
          | 60
          | 61
          | 62
          | 63
          | 64
          | 65
          | 66
          | 67
          | 68
          | 69
          | 70
          | 71
          | 72
          | 73
          | 74
          | 75
          | 76
          | 77
          | 78
          | 79
          | 80
          | 81
          | 82
          | 83
          | 84
          | 85
          | 86
          | 87
          | 88
          | 89
          | 90
          | 91
          | 92
          | 93
          | 94
          | 95
          | 96
          | 97
          | 98
          | 99
          | 100
          | 101
          | 102
          | 103
          | 104
          | 105
          | 106
          | 107
          | 108
          | 109
          | 110
          | 111
          | 112
          | 113
          | 114
          | 115
          | 116
          | 117
          | 118
          | 119
          | 120
          | 121
          | 122
          | 123
          | 124
          | 125
          | 126
          | 127
          | 128
          | 129
          | 130
          | 131
          | 132
          | 133
          | 134
          | 135
          | 136
          | 137
          | 138
          | 139
          | 140
          | 141
          | 142
          | 143
          | 144
          | 145
          | 146
          | 147
          | 148
          | 149
          | 150
          | 151
          | 152
          | 153
          | 154
          | 155
          | 156
          | 157
          | 158
          | 159
          | 160
          | 161
          | 162
          | 163
          | 164
          | 165
          | 166
          | 167
          | 168
          | 169
          | 170
          | 171
          | 172
          | 173
          | 174
          | 175
          | 176
          | 177
          | 178
          | 179
          | 180
          | 181
          | 182
          | 183
          | 184
          | 185
          | 186
          | 187
          | 188
          | 189
          | 190
          | 191
          | 192
          | 193
          | 194
          | 195
          | 196
          | 197
          | 198
          | 199
          | 200
          | 201
          | 202
          | 203
          | 204
          | 205
          | 206
          | 207
          | 208
          | 209
          | 210
          | 211
          | 212
          | 213
          | 214
          | 215
          | 216
          | 217
          | 218
          | 219
          | 220
          | 221
          | 222
          | 223
          | 224
          | 225
          | 226
          | 227
          | 228
          | 229
          | 230
          | 231
          | 232
          | 233
          | 234
          | 235
          | 236
          | 237
          | 238
          | 239
          | 240
          | 241
          | 242
          | 243
          | 244
          | 245
          | 246
          | 247
          | 248
          | 249
          | 250
          | 251
          | 252
          | 253
          | 254
          | 255
          | 256
          | 257
          | 258
          | 259
          | 260
          | 261
          | 262
          | 263
          | 264
          | 265
          | 266
          | 267
          | 268
          | 269
          | 270
          | 271
          | 272
          | 273
          | 274
          | 275
          | 276
          | 277
          | 278
          | 279
          | 280
          | 281
          | 282
          | 283
          | 284
          | 285
          | 286
          | 287
          | 288
          | 289
          | 290
          | 291
          | 292
          | 293
          | 294
          | 295
          | 296
          | 297
          | 298
          | 299
          | 300
          | 301
          | 302
          | 303
          | 304
          | 305
          | 306
          | 307
          | 308
          | 309
          | 310
          | 311
          | 312
          | 313
          | 314
          | 315
          | 316
          | 317
          | 318
          | 319
          | 320
          | 321
          | 322
          | 323
          | 324
          | 325
          | 326
          | 327
          | 328
          | 329
          | 330
          | 331
          | 332
          | 333
          | 334
          | 335
          | 336
          | 337
          | 338
          | 339
          | 340
          | 341
          | 342
          | 343
          | 344
          | 345
          | 346
          | 347
          | 348
          | 349
          | 350
          | 351
          | 352
          | 353
          | 354
          | 355
          | 356
          | 357
          | 358
          | 359
          | 360
          | 361
          | 362
          | 363
          | 364
          | 365
          | 366
          | 367
          | 368
          | 369
          | 370
          | 371
          | 372
          | 373
          | 374
          | 375
          | 376
          | 377
          | 378
          | 379
          | 380
          | 381
          | 382
          | 383
          | 384
          | 385
          | 386
          | 387
          | 388
          | 389
          | 390
          | 391
          | 392
          | 393
          | 394
          | 395
          | 396
          | 397
          | 398
          | 399
          | 400
          | 401
          | 402
          | 403
          | 404
          | 405
          | 406
          | 407
          | 408
          | 409
          | 410
          | 411
          | 412
          | 413
          | 414
          | 415
          | 416
          | 417
          | 418
          | 419
          | 420
          | 421
          | 422
          | 423
          | 424
          | 425
          | 426
          | 427
          | 428
          | 429
          | 430
          | 431
          | 432
          | 433
          | 434
          | 435
          | 436
          | 437
          | 438
          | 439
          | 440
          | 441
          | 442
          | 443
          | 444
          | 445
          | 446
          | 447
          | 448
          | 449
          | 450
          | 451
          | 452
          | 453
          | 454
          | 455
          | 456
          | 457
          | 458
          | 459
          | 460
          | 461
          | 462
          | 463
          | 464
          | 465
          | 466
          | 467
          | 468
          | 469
          | 470
          | 471
          | 472
          | 473
          | 474
          | 475
          | 476
          | 477
          | 478
          | 479
          | 480
          | 481
          | 482
          | 483
          | 484
          | 485
          | 486
          | 487
          | 488
          | 489
          | 490
          | 491
          | 492
          | 493
          | 494
          | 495
          | 496
          | 497
          | 498
          | 499
          | 500
          | 501
          | 502
          | 503
          | 504
          | 505
          | 506
          | 507
          | 508
          | 509
          | 510
          | 511
          | 512
          | 513
          | 514
          | 515
          | 516
          | 517
          | 518
          | 519
          | 520
          | 521
          | 522
          | 523
          | 524
          | 525
          | 526
          | 527
          | 528
          | 529
          | 530
          | 531
          | 532
          | 533
          | 534
          | 535
          | 536
          | 537
          | 538
          | 539
          | 540
          | 541
          | 542
          | 543
          | 544
          | 545
          | 546
          | 547
          | 548
          | 549
          | 550
          | 551
          | 552
          | 553
          | 554
          | 555
          | 556
          | 557
          | 558
          | 559
          | 560
          | 561
          | 562
          | 563
          | 564
          | 565
          | 566
          | 567
          | 568
          | 569
          | 570
          | 571
          | 572
          | 573
          | 574
          | 575
          | 576
          | 577
          | 578
          | 579
          | 580
          | 581
          | 582
          | 583
          | 584
          | 585
          | 586
          | 587
          | 588
          | 589
          | 590
          | 591
          | 592
          | 593
          | 594
          | 595
          | 596
          | 597
          | 598
          | 599
          | 600
          | 601
          | 602
          | 603
          | 604
          | 605
          | 606
          | 607
          | 608
          | 609
          | 610
          | 611
          | 612
          | 613
          | 614
          | 615
          | 616
          | 617
          | 618
          | 619
          | 620
          | 621
          | 622
          | 623
          | 624
          | 625
          | 626
          | 627
          | 628
          | 629
          | 630
          | 631
          | 632
          | 633
          | 634
          | 635
          | 636
          | 637
          | 638
          | 639
          | 640
          | 641
          | 642
          | 643
          | 644
          | 645
          | 646
          | 647
          | 648
          | 649
          | 650
          | 651
          | 652
          | 653
          | 654
          | 655
          | 656
          | 657
          | 658
          | 659
          | 660
          | 661
          | 662
          | 663
          | 664
          | 665
          | 666
          | 667
          | 668
          | 669
          | 670
          | 671
          | 672
          | 673
          | 674
          | 675
          | 676
          | 677
          | 678
          | 679
          | 680
          | 681
          | 682
          | 683
          | 684
          | 685
          | 686
          | 687
          | 688
          | 689
          | 690
          | 691
          | 692
          | 693
          | 694
          | 695
          | 696
          | 697
          | 698
          | 699
          | 700
          | 701
          | 702
          | 703
          | 704
          | 705
          | 706
          | 707
          | 708
          | 709
          | 710
          | 711
          | 712
          | 713
          | 714
          | 715
          | 716
          | 717
          | 718
          | 719
          | 720
          | 721
          | 722
          | 723
          | 724
          | 725
          | 726
          | 727
          | 728
          | 729
          | 730
          | 731
          | 732
          | 733
          | 734
          | 735
          | 736
          | 737
          | 738
          | 739
          | 740
          | 741
          | 742
          | 743
          | 744
          | 745
          | 746
          | 747
          | 748
          | 749
          | 750
          | 751
          | 752
          | 753
          | 754
          | 755
          | 756
          | 757
          | 758
          | 759
          | 760
          | 761
          | 762
          | 763
          | 764
          | 765
          | 766
          | 767
          | 768
          | 769
          | 770
          | 771
          | 772
          | 773
          | 774
          | 775
          | 776
          | 777
          | 778
          | 779
          | 780
          | 781
          | 782
          | 783
          | 784
          | 785
          | 786
          | 787
          | 788
          | 789
          | 790
          | 791
          | 792
          | 793
          | 794
          | 795
          | 796
          | 797
          | 798
          | 799
          | 800
          | 801
          | 802
          | 803
          | 804
          | 805
          | 806
          | 807
          | 808
          | 809
          | 810
          | 811
          | 812
          | 813
          | 814
          | 815
          | 816
          | 817
          | 818
          | 819
          | 820
          | 821
          | 822
          | 823
          | 824
          | 825
          | 826
          | 827
          | 828
          | 829
          | 830
          | 831
          | 832
          | 833
          | 834
          | 835
          | 836
          | 837
          | 838
          | 839
          | 840
          | 841
          | 842
          | 843
          | 844
          | 845
          | 846
          | 847
          | 848
          | 849
          | 850
          | 851
          | 852
          | 853
          | 854
          | 855
          | 856
          | 857
          | 858
          | 859
          | 860
          | 861
          | 862
          | 863
          | 864
          | 865
          | 866
          | 867
          | 868
          | 869
          | 870
          | 871
          | 872
          | 873
          | 874
          | 875
          | 876
          | 877
          | 878
          | 879
          | 880
          | 881
          | 882
          | 883
          | 884
          | 885
          | 886
          | 887
          | 888
          | 889
          | 890
          | 891
          | 892
          | 893
          | 894
          | 895
          | 896
          | 897
          | 898
          | 899
          | 900
          | 901
          | 902
          | 903
          | 904
          | 905
          | 906
          | 907
          | 908
          | 909
          | 910
          | 911
          | 912
          | 913
          | 914
          | 915
          | 916
          | 917
          | 918
          | 919
          | 920
          | 921
          | 922
          | 923
          | 924
          | 925
          | 926
          | 927
          | 928
          | 929
          | 930
          | 931
          | 932
          | 933
          | 934
          | 935
          | 936
          | 937
          | 938
          | 939
          | 940
          | 941
          | 942
          | 943
          | 944
          | 945
          | 946
          | 947
          | 948
          | 949
          | 950
          | 951
          | 952
          | 953
          | 954
          | 955
          | 956
          | 957
          | 958
          | 959
          | 960
          | 961
          | 962
          | 963
          | 964
          | 965
          | 966
          | 967
          | 968
          | 969
          | 970
          | 971
          | 972
          | 973
          | 974
          | 975
          | 976
          | 977
          | 978
          | 979
          | 980
          | 981
          | 982
          | 983
          | 984
          | 985
          | 986
          | 987
          | 988
          | 989
          | 990
          | 991
          | 992
          | 993
          | 994
          | 995
          | 996
          | 997
          | 998
          | undefined;
        hideDisabledOptions?: boolean | undefined;
        disabledHours?: string | undefined;
        disabledMinutes?: string | undefined;
        disabledSeconds?: string | undefined;
        changeOnScroll?: boolean | undefined;
      } & {
        defaultValue?:
          | {
              clone: string;
              isValid: string;
              year: string;
              month: string;
              date: string;
              day: string;
              hour: string;
              minute: string;
              second: string;
              millisecond: string;
              set: string;
              get: string;
              add: string;
              subtract: string;
              startOf: string;
              endOf: string;
              format: string;
              diff: string;
              valueOf: string;
              unix: string;
              daysInMonth: string;
              toDate: string;
              toJSON: string;
              toISOString: string;
              toString: string;
              utcOffset: string;
              isBefore: string;
              isSame: string;
              isAfter: string;
              locale: string;
            }[]
          | undefined;
        defaultOpenValue?:
          | {
              clone: string;
              isValid: string;
              year: string;
              month: string;
              date: string;
              day: string;
              hour: string;
              minute: string;
              second: string;
              millisecond: string;
              set: string;
              get: string;
              add: string;
              subtract: string;
              startOf: string;
              endOf: string;
              format: string;
              diff: string;
              valueOf: string;
              unix: string;
              daysInMonth: string;
              toDate: string;
              toJSON: string;
              toISOString: string;
              toString: string;
              utcOffset: string;
              isBefore: string;
              isSame: string;
              isAfter: string;
              locale: string;
            }[]
          | undefined;
        disabledTime?: string | undefined;
      });

  id?: string | { start?: string | undefined; end?: string | undefined };

  value?: null | {
    '0': any;
    '1': any;
    length: any;
    toString: string;
    toLocaleString: string;
    pop: string;
    push: string;
    concat: string;
    join: string;
    reverse: string;
    shift: string;
    slice: string;
    sort: string;
    splice: string;
    unshift: string;
    indexOf: string;
    lastIndexOf: string;
    every: string;
    some: string;
    forEach: string;
    map: string;
    filter: string;
    reduce: string;
    reduceRight: string;
    find: string;
    findIndex: string;
    fill: string;
    copyWithin: string;
    entries: string;
    keys: string;
    values: string;
    includes: string;
    flatMap: string;
    flat: string;
    '__@iterator@522': string;
    '__@unscopables@524': {
      length?: boolean | undefined;
      toString?: boolean | undefined;
      toLocaleString?: boolean | undefined;
      pop?: boolean | undefined;
      push?: boolean | undefined;
      concat?: boolean | undefined;
      join?: boolean | undefined;
      reverse?: boolean | undefined;
      shift?: boolean | undefined;
      slice?: boolean | undefined;
      sort?: boolean | undefined;
      splice?: boolean | undefined;
      unshift?: boolean | undefined;
      indexOf?: boolean | undefined;
      lastIndexOf?: boolean | undefined;
      every?: boolean | undefined;
      some?: boolean | undefined;
      forEach?: boolean | undefined;
      map?: boolean | undefined;
      filter?: boolean | undefined;
      reduce?: boolean | undefined;
      reduceRight?: boolean | undefined;
      find?: boolean | undefined;
      findIndex?: boolean | undefined;
      fill?: boolean | undefined;
      copyWithin?: boolean | undefined;
      entries?: boolean | undefined;
      keys?: boolean | undefined;
      values?: boolean | undefined;
      includes?: boolean | undefined;
      flatMap?: boolean | undefined;
      flat?: boolean | undefined;
      '__@iterator@522'?: boolean | undefined;
      '__@unscopables@524'?: boolean | undefined;
      at?: boolean | undefined;
    };
    at: string;
  };

  defaultValue?: {
    '0': any;
    '1': any;
    length: any;
    toString: string;
    toLocaleString: string;
    pop: string;
    push: string;
    concat: string;
    join: string;
    reverse: string;
    shift: string;
    slice: string;
    sort: string;
    splice: string;
    unshift: string;
    indexOf: string;
    lastIndexOf: string;
    every: string;
    some: string;
    forEach: string;
    map: string;
    filter: string;
    reduce: string;
    reduceRight: string;
    find: string;
    findIndex: string;
    fill: string;
    copyWithin: string;
    entries: string;
    keys: string;
    values: string;
    includes: string;
    flatMap: string;
    flat: string;
    '__@iterator@522': string;
    '__@unscopables@524': {
      length?: boolean | undefined;
      toString?: boolean | undefined;
      toLocaleString?: boolean | undefined;
      pop?: boolean | undefined;
      push?: boolean | undefined;
      concat?: boolean | undefined;
      join?: boolean | undefined;
      reverse?: boolean | undefined;
      shift?: boolean | undefined;
      slice?: boolean | undefined;
      sort?: boolean | undefined;
      splice?: boolean | undefined;
      unshift?: boolean | undefined;
      indexOf?: boolean | undefined;
      lastIndexOf?: boolean | undefined;
      every?: boolean | undefined;
      some?: boolean | undefined;
      forEach?: boolean | undefined;
      map?: boolean | undefined;
      filter?: boolean | undefined;
      reduce?: boolean | undefined;
      reduceRight?: boolean | undefined;
      find?: boolean | undefined;
      findIndex?: boolean | undefined;
      fill?: boolean | undefined;
      copyWithin?: boolean | undefined;
      entries?: boolean | undefined;
      keys?: boolean | undefined;
      values?: boolean | undefined;
      includes?: boolean | undefined;
      flatMap?: boolean | undefined;
      flat?: boolean | undefined;
      '__@iterator@522'?: boolean | undefined;
      '__@unscopables@524'?: boolean | undefined;
      at?: boolean | undefined;
    };
    at: string;
  };

  onChange?: string;

  placeholder?: {
    '0': any;
    '1': any;
    length: any;
    toString: string;
    toLocaleString: string;
    pop: string;
    push: string;
    concat: string;
    join: string;
    reverse: string;
    shift: string;
    slice: string;
    sort: string;
    splice: string;
    unshift: string;
    indexOf: string;
    lastIndexOf: string;
    every: string;
    some: string;
    forEach: string;
    map: string;
    filter: string;
    reduce: string;
    reduceRight: string;
    find: string;
    findIndex: string;
    fill: string;
    copyWithin: string;
    entries: string;
    keys: string;
    values: string;
    includes: string;
    flatMap: string;
    flat: string;
    '__@iterator@522': string;
    '__@unscopables@524': {
      length?: boolean | undefined;
      toString?: boolean | undefined;
      toLocaleString?: boolean | undefined;
      pop?: boolean | undefined;
      push?: boolean | undefined;
      concat?: boolean | undefined;
      join?: boolean | undefined;
      reverse?: boolean | undefined;
      shift?: boolean | undefined;
      slice?: boolean | undefined;
      sort?: boolean | undefined;
      splice?: boolean | undefined;
      unshift?: boolean | undefined;
      indexOf?: boolean | undefined;
      lastIndexOf?: boolean | undefined;
      every?: boolean | undefined;
      some?: boolean | undefined;
      forEach?: boolean | undefined;
      map?: boolean | undefined;
      filter?: boolean | undefined;
      reduce?: boolean | undefined;
      reduceRight?: boolean | undefined;
      find?: boolean | undefined;
      findIndex?: boolean | undefined;
      fill?: boolean | undefined;
      copyWithin?: boolean | undefined;
      entries?: boolean | undefined;
      keys?: boolean | undefined;
      values?: boolean | undefined;
      includes?: boolean | undefined;
      flatMap?: boolean | undefined;
      flat?: boolean | undefined;
      '__@iterator@522'?: boolean | undefined;
      '__@unscopables@524'?: boolean | undefined;
      at?: boolean | undefined;
    };
    at: string;
  };

  disabled?:
    | boolean
    | {
        '0': any;
        '1': any;
        length: any;
        toString: string;
        toLocaleString: string;
        pop: string;
        push: string;
        concat: string;
        join: string;
        reverse: string;
        shift: string;
        slice: string;
        sort: string;
        splice: string;
        unshift: string;
        indexOf: string;
        lastIndexOf: string;
        every: string;
        some: string;
        forEach: string;
        map: string;
        filter: string;
        reduce: string;
        reduceRight: string;
        find: string;
        findIndex: string;
        fill: string;
        copyWithin: string;
        entries: string;
        keys: string;
        values: string;
        includes: string;
        flatMap: string;
        flat: string;
        '__@iterator@522': string;
        '__@unscopables@524': {
          length?: boolean | undefined;
          toString?: boolean | undefined;
          toLocaleString?: boolean | undefined;
          pop?: boolean | undefined;
          push?: boolean | undefined;
          concat?: boolean | undefined;
          join?: boolean | undefined;
          reverse?: boolean | undefined;
          shift?: boolean | undefined;
          slice?: boolean | undefined;
          sort?: boolean | undefined;
          splice?: boolean | undefined;
          unshift?: boolean | undefined;
          indexOf?: boolean | undefined;
          lastIndexOf?: boolean | undefined;
          every?: boolean | undefined;
          some?: boolean | undefined;
          forEach?: boolean | undefined;
          map?: boolean | undefined;
          filter?: boolean | undefined;
          reduce?: boolean | undefined;
          reduceRight?: boolean | undefined;
          find?: boolean | undefined;
          findIndex?: boolean | undefined;
          fill?: boolean | undefined;
          copyWithin?: boolean | undefined;
          entries?: boolean | undefined;
          keys?: boolean | undefined;
          values?: boolean | undefined;
          includes?: boolean | undefined;
          flatMap?: boolean | undefined;
          flat?: boolean | undefined;
          '__@iterator@522'?: boolean | undefined;
          '__@unscopables@524'?: boolean | undefined;
          at?: boolean | undefined;
        };
        at: string;
      };

  onFocus?: string;

  onBlur?: string;

  onKeyDown?: string;

  accept?: string;

  alt?: string;

  autoComplete?: string;

  capture?: boolean | 'user' | 'environment';

  checked?: boolean;

  enterKeyHint?:
    | 'enter'
    | 'done'
    | 'go'
    | 'next'
    | 'previous'
    | 'search'
    | 'send';

  form?: string;

  formAction?: string;

  formEncType?: string;

  formMethod?: string;

  formNoValidate?: boolean;

  formTarget?: string;

  height?: string | number;

  list?: string;

  maxLength?: number;

  minLength?: number;

  multiple?: boolean;

  name?: string;

  pattern?: string;

  readOnly?: boolean;

  required?: boolean;

  src?: string;

  step?: string | number;

  type?: string;

  width?: string | number;

  defaultChecked?: boolean;

  suppressContentEditableWarning?: boolean;

  suppressHydrationWarning?: boolean;

  accessKey?: string;

  autoFocus?: boolean;

  className?: string;

  contentEditable?: boolean | 'true' | 'false' | 'inherit' | 'plaintext-only';

  contextMenu?: string;

  dir?: string;

  draggable?: boolean | 'true' | 'false';

  hidden?: boolean;

  lang?: string;

  nonce?: string;

  slot?: string;

  spellCheck?: boolean | 'true' | 'false';

  style?: '<css-properties>';

  tabIndex?: number;

  title?: string;

  translate?: 'yes' | 'no';

  radioGroup?: string;

  role?: string;

  about?: string;

  content?: string;

  datatype?: string;

  inlist?: any;

  prefix?: string;

  property?: string;

  rel?: string;

  resource?: string;

  rev?: string;

  typeof?: string;

  vocab?: string;

  autoCapitalize?: string;

  autoCorrect?: string;

  autoSave?: string;

  color?: string;

  itemProp?: string;

  itemScope?: boolean;

  itemType?: string;

  itemID?: string;

  itemRef?: string;

  results?: number;

  security?: string;

  unselectable?: 'off' | 'on';

  inputMode?:
    | 'email'
    | 'tel'
    | 'search'
    | 'text'
    | 'url'
    | 'none'
    | 'numeric'
    | 'decimal';

  is?: string;

  'aria-activedescendant'?: string;

  'aria-atomic'?: boolean | 'true' | 'false';

  'aria-autocomplete'?: 'list' | 'none' | 'inline' | 'both';

  'aria-braillelabel'?: string;

  'aria-brailleroledescription'?: string;

  'aria-busy'?: boolean | 'true' | 'false';

  'aria-checked'?: boolean | 'true' | 'false' | 'mixed';

  'aria-colcount'?: number;

  'aria-colindex'?: number;

  'aria-colindextext'?: string;

  'aria-colspan'?: number;

  'aria-controls'?: string;

  'aria-current'?:
    | boolean
    | 'time'
    | 'date'
    | 'true'
    | 'false'
    | 'step'
    | 'page'
    | 'location';

  'aria-describedby'?: string;

  'aria-description'?: string;

  'aria-details'?: string;

  'aria-disabled'?: boolean | 'true' | 'false';

  'aria-dropeffect'?: 'link' | 'none' | 'popup' | 'copy' | 'execute' | 'move';

  'aria-errormessage'?: string;

  'aria-expanded'?: boolean | 'true' | 'false';

  'aria-flowto'?: string;

  'aria-grabbed'?: boolean | 'true' | 'false';

  'aria-haspopup'?:
    | boolean
    | 'true'
    | 'false'
    | 'dialog'
    | 'menu'
    | 'grid'
    | 'listbox'
    | 'tree';

  'aria-hidden'?: boolean | 'true' | 'false';

  'aria-invalid'?: boolean | 'true' | 'false' | 'grammar' | 'spelling';

  'aria-keyshortcuts'?: string;

  'aria-label'?: string;

  'aria-labelledby'?: string;

  'aria-level'?: number;

  'aria-live'?: 'off' | 'assertive' | 'polite';

  'aria-modal'?: boolean | 'true' | 'false';

  'aria-multiline'?: boolean | 'true' | 'false';

  'aria-multiselectable'?: boolean | 'true' | 'false';

  'aria-orientation'?: 'horizontal' | 'vertical';

  'aria-owns'?: string;

  'aria-placeholder'?: string;

  'aria-posinset'?: number;

  'aria-pressed'?: boolean | 'true' | 'false' | 'mixed';

  'aria-readonly'?: boolean | 'true' | 'false';

  'aria-relevant'?:
    | 'text'
    | 'additions'
    | 'additions removals'
    | 'additions text'
    | 'all'
    | 'removals'
    | 'removals additions'
    | 'removals text'
    | 'text additions'
    | 'text removals';

  'aria-required'?: boolean | 'true' | 'false';

  'aria-roledescription'?: string;

  'aria-rowcount'?: number;

  'aria-rowindex'?: number;

  'aria-rowindextext'?: string;

  'aria-rowspan'?: number;

  'aria-selected'?: boolean | 'true' | 'false';

  'aria-setsize'?: number;

  'aria-sort'?: 'none' | 'ascending' | 'descending' | 'other';

  'aria-valuemax'?: number;

  'aria-valuemin'?: number;

  'aria-valuenow'?: number;

  'aria-valuetext'?: string;
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  children?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  dangerouslySetInnerHTML?: { __html: string | {} };

  onCopy?: string;

  onCopyCapture?: string;

  onCut?: string;

  onCutCapture?: string;

  onPaste?: string;

  onPasteCapture?: string;

  onCompositionEnd?: string;

  onCompositionEndCapture?: string;

  onCompositionStart?: string;

  onCompositionStartCapture?: string;

  onCompositionUpdate?: string;

  onCompositionUpdateCapture?: string;

  onFocusCapture?: string;

  onBlurCapture?: string;

  onChangeCapture?: string;

  onBeforeInput?: string;

  onBeforeInputCapture?: string;

  onInput?: string;

  onInputCapture?: string;

  onReset?: string;

  onResetCapture?: string;

  onSubmit?: string;

  onSubmitCapture?: string;

  onInvalidCapture?: string;

  onLoad?: string;

  onLoadCapture?: string;

  onError?: string;

  onErrorCapture?: string;

  onKeyDownCapture?: string;

  onKeyPress?: string;

  onKeyPressCapture?: string;

  onKeyUp?: string;

  onKeyUpCapture?: string;

  onAbort?: string;

  onAbortCapture?: string;

  onCanPlay?: string;

  onCanPlayCapture?: string;

  onCanPlayThrough?: string;

  onCanPlayThroughCapture?: string;

  onDurationChange?: string;

  onDurationChangeCapture?: string;

  onEmptied?: string;

  onEmptiedCapture?: string;

  onEncrypted?: string;

  onEncryptedCapture?: string;

  onEnded?: string;

  onEndedCapture?: string;

  onLoadedData?: string;

  onLoadedDataCapture?: string;

  onLoadedMetadata?: string;

  onLoadedMetadataCapture?: string;

  onLoadStart?: string;

  onLoadStartCapture?: string;

  onPause?: string;

  onPauseCapture?: string;

  onPlay?: string;

  onPlayCapture?: string;

  onPlaying?: string;

  onPlayingCapture?: string;

  onProgress?: string;

  onProgressCapture?: string;

  onRateChange?: string;

  onRateChangeCapture?: string;

  onResize?: string;

  onResizeCapture?: string;

  onSeeked?: string;

  onSeekedCapture?: string;

  onSeeking?: string;

  onSeekingCapture?: string;

  onStalled?: string;

  onStalledCapture?: string;

  onSuspend?: string;

  onSuspendCapture?: string;

  onTimeUpdate?: string;

  onTimeUpdateCapture?: string;

  onVolumeChange?: string;

  onVolumeChangeCapture?: string;

  onWaiting?: string;

  onWaitingCapture?: string;

  onAuxClick?: string;

  onAuxClickCapture?: string;

  onClick?: string;

  onClickCapture?: string;

  onContextMenu?: string;

  onContextMenuCapture?: string;

  onDoubleClick?: string;

  onDoubleClickCapture?: string;

  onDrag?: string;

  onDragCapture?: string;

  onDragEnd?: string;

  onDragEndCapture?: string;

  onDragEnter?: string;

  onDragEnterCapture?: string;

  onDragExit?: string;

  onDragExitCapture?: string;

  onDragLeave?: string;

  onDragLeaveCapture?: string;

  onDragOver?: string;

  onDragOverCapture?: string;

  onDragStart?: string;

  onDragStartCapture?: string;

  onDrop?: string;

  onDropCapture?: string;

  onMouseDown?: string;

  onMouseDownCapture?: string;

  onMouseEnter?: string;

  onMouseLeave?: string;

  onMouseMove?: string;

  onMouseMoveCapture?: string;

  onMouseOut?: string;

  onMouseOutCapture?: string;

  onMouseOver?: string;

  onMouseOverCapture?: string;

  onMouseUp?: string;

  onMouseUpCapture?: string;

  onSelectCapture?: string;

  onTouchCancel?: string;

  onTouchCancelCapture?: string;

  onTouchEnd?: string;

  onTouchEndCapture?: string;

  onTouchMove?: string;

  onTouchMoveCapture?: string;

  onTouchStart?: string;

  onTouchStartCapture?: string;

  onPointerDown?: string;

  onPointerDownCapture?: string;

  onPointerMove?: string;

  onPointerMoveCapture?: string;

  onPointerUp?: string;

  onPointerUpCapture?: string;

  onPointerCancel?: string;

  onPointerCancelCapture?: string;

  onPointerEnter?: string;

  onPointerLeave?: string;

  onPointerOver?: string;

  onPointerOverCapture?: string;

  onPointerOut?: string;

  onPointerOutCapture?: string;

  onGotPointerCapture?: string;

  onGotPointerCaptureCapture?: string;

  onLostPointerCapture?: string;

  onLostPointerCaptureCapture?: string;

  onScroll?: string;

  onScrollCapture?: string;

  onWheel?: string;

  onWheelCapture?: string;

  onAnimationStart?: string;

  onAnimationStartCapture?: string;

  onAnimationEnd?: string;

  onAnimationEndCapture?: string;

  onAnimationIteration?: string;

  onAnimationIterationCapture?: string;

  onTransitionEnd?: string;

  onTransitionEndCapture?: string;
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  prevIcon?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  nextIcon?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  superPrevIcon?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  superNextIcon?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  direction?: 'ltr' | 'rtl';

  prefixCls?: string;

  styles?: { popup?: any };

  classNames?: { popup?: any };

  picker?: 'time' | 'date' | 'week' | 'month' | 'quarter' | 'year';

  showWeek?: boolean;

  format?: string | string[] | { format: string; type?: 'mask' | undefined };
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  suffixIcon?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  allowClear?:
    | boolean
    | {
        clearIcon?:
          | string
          | number
          | boolean
          | (string | number | boolean | null)[]
          | null
          | undefined;
      };
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  clearIcon?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  inputReadOnly?: boolean;

  order?: boolean;

  disabledDate?: string;

  /**
   表达式类型参考：
   ```typescript
   DateType extends AnyObject;
   ValueType = DayJs;
   ```
   */
  minDate?: any;

  /**
   表达式类型参考：
   ```typescript
   DateType extends AnyObject;
   ValueType = DayJs;
   ```
   */
  maxDate?: any;

  /**
   表达式类型参考：
   ```typescript
   DateType extends AnyObject;
   ValueType = DayJs;
   ```
   */
  defaultOpenValue?: any;

  defaultOpen?: boolean;

  open?: boolean;

  onOpenChange?: string;

  popupAlign?: {
    points?: string[] | undefined;
    _experimental?: {} | undefined;
    offset?: (string | number)[] | undefined;
    targetOffset?: (string | number)[] | undefined;
    overflow?:
      | {
          adjustX?: number | boolean | undefined;
          adjustY?: number | boolean | undefined;
          shiftX?: number | boolean | undefined;
          shiftY?: number | boolean | undefined;
        }
      | undefined;
    autoArrow?: boolean | undefined;
    htmlRegion?: 'visible' | 'scroll' | 'visibleFirst' | undefined;
    dynamicInset?: boolean | undefined;
    useCssRight?: boolean | undefined;
    useCssBottom?: boolean | undefined;
    useCssTransform?: boolean | undefined;
    ignoreShake?: boolean | undefined;
  };

  getPopupContainer?: string;

  placement?: 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight';

  builtinPlacements?: {};

  needConfirm?: boolean;

  changeOnBlur?: boolean;

  preserveInvalidOnBlur?: boolean;

  transitionName?: string;

  components?: {
    time?: any;
    date?: any;
    week?: any;
    month?: any;
    quarter?: any;
    year?: any;
    decade?: any;
    datetime?: any;
    button?:
      | string
      | {
          propTypes?: {} | undefined;
          contextType?:
            | {
                Provider: string;
                Consumer: string;
                displayName?: string | undefined;
              }
            | undefined;
          contextTypes?: {} | undefined;
          childContextTypes?: {} | undefined;
          defaultProps?: {} | undefined;
          displayName?: string | undefined;
          getDerivedStateFromProps?: string | undefined;
          getDerivedStateFromError?: string | undefined;
        }
      | undefined;
    input?:
      | string
      | {
          propTypes?: {} | undefined;
          contextType?:
            | {
                Provider: string;
                Consumer: string;
                displayName?: string | undefined;
              }
            | undefined;
          contextTypes?: {} | undefined;
          childContextTypes?: {} | undefined;
          defaultProps?: {} | undefined;
          displayName?: string | undefined;
          getDerivedStateFromProps?: string | undefined;
          getDerivedStateFromError?: string | undefined;
        }
      | undefined;
  };

  inputRender?: string;

  cellRender?: string;

  dateRender?: string;

  monthCellRender?: string;

  showNow?: boolean;

  showToday?: boolean;

  panelRender?: string;

  renderExtraFooter?: string;

  disabledTime?: string;

  showHour?: boolean;

  showMinute?: boolean;

  showSecond?: boolean;

  showMillisecond?: boolean;

  use12Hours?: boolean;

  hourStep?:
    | 4
    | 3
    | 1
    | 2
    | 5
    | 6
    | 7
    | 8
    | 9
    | 10
    | 11
    | 12
    | 13
    | 14
    | 15
    | 16
    | 17
    | 18
    | 19
    | 20
    | 21
    | 22;

  minuteStep?:
    | 4
    | 3
    | 1
    | 2
    | 5
    | 6
    | 7
    | 8
    | 9
    | 10
    | 11
    | 12
    | 13
    | 14
    | 15
    | 16
    | 17
    | 18
    | 19
    | 20
    | 21
    | 22
    | 23
    | 24
    | 25
    | 26
    | 27
    | 28
    | 29
    | 30
    | 31
    | 32
    | 33
    | 34
    | 35
    | 36
    | 37
    | 38
    | 39
    | 40
    | 41
    | 42
    | 43
    | 44
    | 45
    | 46
    | 47
    | 48
    | 49
    | 50
    | 51
    | 52
    | 53
    | 54
    | 55
    | 56
    | 57
    | 58;

  secondStep?:
    | 4
    | 3
    | 1
    | 2
    | 5
    | 6
    | 7
    | 8
    | 9
    | 10
    | 11
    | 12
    | 13
    | 14
    | 15
    | 16
    | 17
    | 18
    | 19
    | 20
    | 21
    | 22
    | 23
    | 24
    | 25
    | 26
    | 27
    | 28
    | 29
    | 30
    | 31
    | 32
    | 33
    | 34
    | 35
    | 36
    | 37
    | 38
    | 39
    | 40
    | 41
    | 42
    | 43
    | 44
    | 45
    | 46
    | 47
    | 48
    | 49
    | 50
    | 51
    | 52
    | 53
    | 54
    | 55
    | 56
    | 57
    | 58;

  millisecondStep?:
    | 4
    | 3
    | 1
    | 2
    | 5
    | 6
    | 7
    | 8
    | 9
    | 10
    | 11
    | 12
    | 13
    | 14
    | 15
    | 16
    | 17
    | 18
    | 19
    | 20
    | 21
    | 22
    | 23
    | 24
    | 25
    | 26
    | 27
    | 28
    | 29
    | 30
    | 31
    | 32
    | 33
    | 34
    | 35
    | 36
    | 37
    | 38
    | 39
    | 40
    | 41
    | 42
    | 43
    | 44
    | 45
    | 46
    | 47
    | 48
    | 49
    | 50
    | 51
    | 52
    | 53
    | 54
    | 55
    | 56
    | 57
    | 58
    | 59
    | 60
    | 61
    | 62
    | 63
    | 64
    | 65
    | 66
    | 67
    | 68
    | 69
    | 70
    | 71
    | 72
    | 73
    | 74
    | 75
    | 76
    | 77
    | 78
    | 79
    | 80
    | 81
    | 82
    | 83
    | 84
    | 85
    | 86
    | 87
    | 88
    | 89
    | 90
    | 91
    | 92
    | 93
    | 94
    | 95
    | 96
    | 97
    | 98
    | 99
    | 100
    | 101
    | 102
    | 103
    | 104
    | 105
    | 106
    | 107
    | 108
    | 109
    | 110
    | 111
    | 112
    | 113
    | 114
    | 115
    | 116
    | 117
    | 118
    | 119
    | 120
    | 121
    | 122
    | 123
    | 124
    | 125
    | 126
    | 127
    | 128
    | 129
    | 130
    | 131
    | 132
    | 133
    | 134
    | 135
    | 136
    | 137
    | 138
    | 139
    | 140
    | 141
    | 142
    | 143
    | 144
    | 145
    | 146
    | 147
    | 148
    | 149
    | 150
    | 151
    | 152
    | 153
    | 154
    | 155
    | 156
    | 157
    | 158
    | 159
    | 160
    | 161
    | 162
    | 163
    | 164
    | 165
    | 166
    | 167
    | 168
    | 169
    | 170
    | 171
    | 172
    | 173
    | 174
    | 175
    | 176
    | 177
    | 178
    | 179
    | 180
    | 181
    | 182
    | 183
    | 184
    | 185
    | 186
    | 187
    | 188
    | 189
    | 190
    | 191
    | 192
    | 193
    | 194
    | 195
    | 196
    | 197
    | 198
    | 199
    | 200
    | 201
    | 202
    | 203
    | 204
    | 205
    | 206
    | 207
    | 208
    | 209
    | 210
    | 211
    | 212
    | 213
    | 214
    | 215
    | 216
    | 217
    | 218
    | 219
    | 220
    | 221
    | 222
    | 223
    | 224
    | 225
    | 226
    | 227
    | 228
    | 229
    | 230
    | 231
    | 232
    | 233
    | 234
    | 235
    | 236
    | 237
    | 238
    | 239
    | 240
    | 241
    | 242
    | 243
    | 244
    | 245
    | 246
    | 247
    | 248
    | 249
    | 250
    | 251
    | 252
    | 253
    | 254
    | 255
    | 256
    | 257
    | 258
    | 259
    | 260
    | 261
    | 262
    | 263
    | 264
    | 265
    | 266
    | 267
    | 268
    | 269
    | 270
    | 271
    | 272
    | 273
    | 274
    | 275
    | 276
    | 277
    | 278
    | 279
    | 280
    | 281
    | 282
    | 283
    | 284
    | 285
    | 286
    | 287
    | 288
    | 289
    | 290
    | 291
    | 292
    | 293
    | 294
    | 295
    | 296
    | 297
    | 298
    | 299
    | 300
    | 301
    | 302
    | 303
    | 304
    | 305
    | 306
    | 307
    | 308
    | 309
    | 310
    | 311
    | 312
    | 313
    | 314
    | 315
    | 316
    | 317
    | 318
    | 319
    | 320
    | 321
    | 322
    | 323
    | 324
    | 325
    | 326
    | 327
    | 328
    | 329
    | 330
    | 331
    | 332
    | 333
    | 334
    | 335
    | 336
    | 337
    | 338
    | 339
    | 340
    | 341
    | 342
    | 343
    | 344
    | 345
    | 346
    | 347
    | 348
    | 349
    | 350
    | 351
    | 352
    | 353
    | 354
    | 355
    | 356
    | 357
    | 358
    | 359
    | 360
    | 361
    | 362
    | 363
    | 364
    | 365
    | 366
    | 367
    | 368
    | 369
    | 370
    | 371
    | 372
    | 373
    | 374
    | 375
    | 376
    | 377
    | 378
    | 379
    | 380
    | 381
    | 382
    | 383
    | 384
    | 385
    | 386
    | 387
    | 388
    | 389
    | 390
    | 391
    | 392
    | 393
    | 394
    | 395
    | 396
    | 397
    | 398
    | 399
    | 400
    | 401
    | 402
    | 403
    | 404
    | 405
    | 406
    | 407
    | 408
    | 409
    | 410
    | 411
    | 412
    | 413
    | 414
    | 415
    | 416
    | 417
    | 418
    | 419
    | 420
    | 421
    | 422
    | 423
    | 424
    | 425
    | 426
    | 427
    | 428
    | 429
    | 430
    | 431
    | 432
    | 433
    | 434
    | 435
    | 436
    | 437
    | 438
    | 439
    | 440
    | 441
    | 442
    | 443
    | 444
    | 445
    | 446
    | 447
    | 448
    | 449
    | 450
    | 451
    | 452
    | 453
    | 454
    | 455
    | 456
    | 457
    | 458
    | 459
    | 460
    | 461
    | 462
    | 463
    | 464
    | 465
    | 466
    | 467
    | 468
    | 469
    | 470
    | 471
    | 472
    | 473
    | 474
    | 475
    | 476
    | 477
    | 478
    | 479
    | 480
    | 481
    | 482
    | 483
    | 484
    | 485
    | 486
    | 487
    | 488
    | 489
    | 490
    | 491
    | 492
    | 493
    | 494
    | 495
    | 496
    | 497
    | 498
    | 499
    | 500
    | 501
    | 502
    | 503
    | 504
    | 505
    | 506
    | 507
    | 508
    | 509
    | 510
    | 511
    | 512
    | 513
    | 514
    | 515
    | 516
    | 517
    | 518
    | 519
    | 520
    | 521
    | 522
    | 523
    | 524
    | 525
    | 526
    | 527
    | 528
    | 529
    | 530
    | 531
    | 532
    | 533
    | 534
    | 535
    | 536
    | 537
    | 538
    | 539
    | 540
    | 541
    | 542
    | 543
    | 544
    | 545
    | 546
    | 547
    | 548
    | 549
    | 550
    | 551
    | 552
    | 553
    | 554
    | 555
    | 556
    | 557
    | 558
    | 559
    | 560
    | 561
    | 562
    | 563
    | 564
    | 565
    | 566
    | 567
    | 568
    | 569
    | 570
    | 571
    | 572
    | 573
    | 574
    | 575
    | 576
    | 577
    | 578
    | 579
    | 580
    | 581
    | 582
    | 583
    | 584
    | 585
    | 586
    | 587
    | 588
    | 589
    | 590
    | 591
    | 592
    | 593
    | 594
    | 595
    | 596
    | 597
    | 598
    | 599
    | 600
    | 601
    | 602
    | 603
    | 604
    | 605
    | 606
    | 607
    | 608
    | 609
    | 610
    | 611
    | 612
    | 613
    | 614
    | 615
    | 616
    | 617
    | 618
    | 619
    | 620
    | 621
    | 622
    | 623
    | 624
    | 625
    | 626
    | 627
    | 628
    | 629
    | 630
    | 631
    | 632
    | 633
    | 634
    | 635
    | 636
    | 637
    | 638
    | 639
    | 640
    | 641
    | 642
    | 643
    | 644
    | 645
    | 646
    | 647
    | 648
    | 649
    | 650
    | 651
    | 652
    | 653
    | 654
    | 655
    | 656
    | 657
    | 658
    | 659
    | 660
    | 661
    | 662
    | 663
    | 664
    | 665
    | 666
    | 667
    | 668
    | 669
    | 670
    | 671
    | 672
    | 673
    | 674
    | 675
    | 676
    | 677
    | 678
    | 679
    | 680
    | 681
    | 682
    | 683
    | 684
    | 685
    | 686
    | 687
    | 688
    | 689
    | 690
    | 691
    | 692
    | 693
    | 694
    | 695
    | 696
    | 697
    | 698
    | 699
    | 700
    | 701
    | 702
    | 703
    | 704
    | 705
    | 706
    | 707
    | 708
    | 709
    | 710
    | 711
    | 712
    | 713
    | 714
    | 715
    | 716
    | 717
    | 718
    | 719
    | 720
    | 721
    | 722
    | 723
    | 724
    | 725
    | 726
    | 727
    | 728
    | 729
    | 730
    | 731
    | 732
    | 733
    | 734
    | 735
    | 736
    | 737
    | 738
    | 739
    | 740
    | 741
    | 742
    | 743
    | 744
    | 745
    | 746
    | 747
    | 748
    | 749
    | 750
    | 751
    | 752
    | 753
    | 754
    | 755
    | 756
    | 757
    | 758
    | 759
    | 760
    | 761
    | 762
    | 763
    | 764
    | 765
    | 766
    | 767
    | 768
    | 769
    | 770
    | 771
    | 772
    | 773
    | 774
    | 775
    | 776
    | 777
    | 778
    | 779
    | 780
    | 781
    | 782
    | 783
    | 784
    | 785
    | 786
    | 787
    | 788
    | 789
    | 790
    | 791
    | 792
    | 793
    | 794
    | 795
    | 796
    | 797
    | 798
    | 799
    | 800
    | 801
    | 802
    | 803
    | 804
    | 805
    | 806
    | 807
    | 808
    | 809
    | 810
    | 811
    | 812
    | 813
    | 814
    | 815
    | 816
    | 817
    | 818
    | 819
    | 820
    | 821
    | 822
    | 823
    | 824
    | 825
    | 826
    | 827
    | 828
    | 829
    | 830
    | 831
    | 832
    | 833
    | 834
    | 835
    | 836
    | 837
    | 838
    | 839
    | 840
    | 841
    | 842
    | 843
    | 844
    | 845
    | 846
    | 847
    | 848
    | 849
    | 850
    | 851
    | 852
    | 853
    | 854
    | 855
    | 856
    | 857
    | 858
    | 859
    | 860
    | 861
    | 862
    | 863
    | 864
    | 865
    | 866
    | 867
    | 868
    | 869
    | 870
    | 871
    | 872
    | 873
    | 874
    | 875
    | 876
    | 877
    | 878
    | 879
    | 880
    | 881
    | 882
    | 883
    | 884
    | 885
    | 886
    | 887
    | 888
    | 889
    | 890
    | 891
    | 892
    | 893
    | 894
    | 895
    | 896
    | 897
    | 898
    | 899
    | 900
    | 901
    | 902
    | 903
    | 904
    | 905
    | 906
    | 907
    | 908
    | 909
    | 910
    | 911
    | 912
    | 913
    | 914
    | 915
    | 916
    | 917
    | 918
    | 919
    | 920
    | 921
    | 922
    | 923
    | 924
    | 925
    | 926
    | 927
    | 928
    | 929
    | 930
    | 931
    | 932
    | 933
    | 934
    | 935
    | 936
    | 937
    | 938
    | 939
    | 940
    | 941
    | 942
    | 943
    | 944
    | 945
    | 946
    | 947
    | 948
    | 949
    | 950
    | 951
    | 952
    | 953
    | 954
    | 955
    | 956
    | 957
    | 958
    | 959
    | 960
    | 961
    | 962
    | 963
    | 964
    | 965
    | 966
    | 967
    | 968
    | 969
    | 970
    | 971
    | 972
    | 973
    | 974
    | 975
    | 976
    | 977
    | 978
    | 979
    | 980
    | 981
    | 982
    | 983
    | 984
    | 985
    | 986
    | 987
    | 988
    | 989
    | 990
    | 991
    | 992
    | 993
    | 994
    | 995
    | 996
    | 997
    | 998;

  hideDisabledOptions?: boolean;

  disabledHours?: string;

  disabledMinutes?: string;

  disabledSeconds?: string;

  changeOnScroll?: boolean;
  /**
表达式类型参考：
```typescript
ReactNode
```
*/
  separator?:
    | null
    | string
    | number
    | boolean
    | (string | number | boolean | null)[];

  onCalendarChange?: string;

  onOk?: string;

  /**
   表达式类型参考：
   ```typescript
   DateType extends AnyObject;
   ValueType = DayJs;
   ```
   */
  defaultPickerValue?:
    | null
    | any
    | any[];

  /**
   表达式类型参考：
   ```typescript
   DateType extends AnyObject;
   ValueType = DayJs;
   ```
   */
  pickerValue?:
    | null
    | any
    | any[];

  onPickerValueChange?: string;

  presets?: {
    label:
      | string
      | number
      | boolean
      | (string | number | boolean | null)[]
      | null;
    value:
      | string
      | string[];
  }[];

  ranges?: {};

  allowEmpty?:
    | boolean
    | [boolean, boolean];

  mode?: {
    '0': any;
    '1': any;
    length: any;
    toString: string;
    toLocaleString: string;
    pop: string;
    push: string;
    concat: string;
    join: string;
    reverse: string;
    shift: string;
    slice: string;
    sort: string;
    splice: string;
    unshift: string;
    indexOf: string;
    lastIndexOf: string;
    every: string;
    some: string;
    forEach: string;
    map: string;
    filter: string;
    reduce: string;
    reduceRight: string;
    find: string;
    findIndex: string;
    fill: string;
    copyWithin: string;
    entries: string;
    keys: string;
    values: string;
    includes: string;
    flatMap: string;
    flat: string;
    '__@iterator@522': string;
    '__@unscopables@524': {
      length?: boolean | undefined;
      toString?: boolean | undefined;
      toLocaleString?: boolean | undefined;
      pop?: boolean | undefined;
      push?: boolean | undefined;
      concat?: boolean | undefined;
      join?: boolean | undefined;
      reverse?: boolean | undefined;
      shift?: boolean | undefined;
      slice?: boolean | undefined;
      sort?: boolean | undefined;
      splice?: boolean | undefined;
      unshift?: boolean | undefined;
      indexOf?: boolean | undefined;
      lastIndexOf?: boolean | undefined;
      every?: boolean | undefined;
      some?: boolean | undefined;
      forEach?: boolean | undefined;
      map?: boolean | undefined;
      filter?: boolean | undefined;
      reduce?: boolean | undefined;
      reduceRight?: boolean | undefined;
      find?: boolean | undefined;
      findIndex?: boolean | undefined;
      fill?: boolean | undefined;
      copyWithin?: boolean | undefined;
      entries?: boolean | undefined;
      keys?: boolean | undefined;
      values?: boolean | undefined;
      includes?: boolean | undefined;
      flatMap?: boolean | undefined;
      flat?: boolean | undefined;
      '__@iterator@522'?: boolean | undefined;
      '__@unscopables@524'?: boolean | undefined;
      at?: boolean | undefined;
    };
    at: string;
  };

  onPanelChange?: string;

  locale?: {
    [key: string]: any,
    dateFormat?: string | undefined;
    dateTimeFormat?: string | undefined;
    weekFormat?: string | undefined;
    monthFormat?: string | undefined;
  };

  size?: 'small' | 'middle' | 'large';

  bordered?: boolean;

  status?: '' | 'warning' | 'error';

  variant?: 'outlined' | 'borderless' | 'filled';

  dropdownClassName?: string;

  popupClassName?: string;

  rootClassName?: string;

  popupStyle?: '<css-properties>';
}
